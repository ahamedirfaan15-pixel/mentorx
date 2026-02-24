/* =========================================
   CHALLENGES API - Code Competition Backend
   Handles challenge retrieval, solution validation, coin awards
   ========================================= */

const express = require('express');
const router = express.Router();
const axios = require('axios');
require('dotenv').config();

const { Challenge, getUserProgress, updateLeaderboard, getLeaderboard } = require('./database');

const { executeCode, LANGUAGE_MAP } = require('./judge0');

// Map to our local constants if needed or just use LANGUAGE_MAP
const LANGUAGE_IDS = LANGUAGE_MAP;

/* =========================================
   GET /api/challenges/:language
   Get all challenges for a language
   ========================================= */
router.get('/challenges/:language', async (req, res) => {
    try {
        const { language } = req.params;

        // Find challenges that support this language
        const challenges = await Challenge.find({ supportedLanguages: language });

        // Return challenges without solutions
        const safeChallenges = challenges.map(challenge => ({
            id: challenge.id,
            title: challenge.title,
            description: challenge.description,
            difficulty: challenge.difficulty,
            coins: challenge.coins,
            category: challenge.category,
            starterCode: challenge.starterTemplates[language] || '',
            testCaseCount: challenge.testCases.length,
            totalAttempts: challenge.totalAttempts || 0,
            successfulSolves: challenge.successfulSolves || 0
        }));

        res.json({
            success: true,
            challenges: safeChallenges
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

/* =========================================
   POST /api/submit
   Submit solution and validate against test cases
   ========================================= */
router.post('/submit', async (req, res) => {
    const { challengeId, code, language, userId, username } = req.body;

    if (!challengeId || !code || !language) {
        return res.status(400).json({
            success: false,
            message: 'Missing required fields'
        });
    }

    try {
        // Find challenge
        const challenge = await Challenge.findOne({ id: challengeId });
        if (!challenge) {
            return res.status(404).json({
                success: false,
                message: 'Challenge not found'
            });
        }

        // Increment attempts on challenge
        challenge.totalAttempts = (challenge.totalAttempts || 0) + 1;
        await challenge.save();

        // Run code against all test cases
        const driverTemplate = challenge.driverTemplates ? challenge.driverTemplates.get(language) : null;
        const results = await runTestCases(code, language, challenge.testCases, driverTemplate);

        // Check if all test cases passed
        const allPassed = results.every(r => r.passed);
        const passedCount = results.filter(r => r.passed).length;
        const totalCount = results.length;

        let coinsAwarded = 0;
        let isFirstSolve = false;

        if (userId) {
            const progress = await getUserProgress(userId, username);
            progress.stats.totalSubmissions = (progress.stats.totalSubmissions || 0) + 1;

            if (allPassed) {
                // Check if it's first time solving this challenge
                if (!progress.solvedChallenges.includes(challengeId)) {
                    progress.solvedChallenges.push(challengeId);
                    progress.coins += challenge.coins;
                    progress.problemsSolved++;

                    // Update category stats
                    if (challenge.difficulty === 'easy') progress.stats.easySolved++;
                    else if (challenge.difficulty === 'medium') progress.stats.mediumSolved++;
                    else if (challenge.difficulty === 'hard') progress.stats.hardSolved++;

                    coinsAwarded = challenge.coins;
                    isFirstSolve = true;

                    // Increment successful solves on challenge
                    challenge.successfulSolves = (challenge.successfulSolves || 0) + 1;
                    await challenge.save();

                    // Update leaderboard
                    await updateLeaderboard(
                        userId,
                        username || progress.username || 'Anonymous',
                        progress.coins,
                        progress.problemsSolved
                    );
                }
            }
            await progress.save();
        }

        res.json({
            success: true,
            allPassed,
            passedCount,
            totalCount,
            results: results.map(r => ({
                passed: r.passed,
                input: r.input,
                expectedOutput: r.expectedOutput,
                actualOutput: r.actualOutput,
                error: r.error,
                status: r.status
            })),
            coinsAwarded,
            isFirstSolve,
            message: allPassed
                ? `✅ All test cases passed! ${isFirstSolve ? `+${coinsAwarded} coins!` : '(Already solved)'}`
                : `❌ ${passedCount}/${totalCount} test cases passed`
        });

    } catch (error) {
        console.error('Submission error:', error);
        res.status(500).json({
            success: false,
            message: 'Error running test cases',
            error: error.message
        });
    }
});

/* =========================================
   Helper: Run code against test cases
   ========================================= */
async function runTestCases(code, language, testCases, driverTemplate) {
    console.log('🔍 DEBUG: runTestCases called with:', {
        language,
        hasDriverTemplate: !!driverTemplate,
        testCaseCount: testCases.length
    });

    const languageId = LANGUAGE_IDS[language];
    if (!languageId) {
        console.error('❌ Language mapping failed:', language, 'Available:', Object.keys(LANGUAGE_IDS));
        throw new Error(`Unsupported language: ${language}`);
    }

    console.log(`✅ Language mapped: ${language} -> ${languageId}`);

    const results = [];

    for (const testCase of testCases) {
        try {
            // Prepare code for execution
            let finalCode = code;
            let inputArgs = testCase.input;

            // If driver template exists (e.g., JS/Python), wrap the code
            if (driverTemplate) {
                // Replace user code placeholder
                finalCode = driverTemplate
                    .replace('// USER_CODE_HERE', code)
                    .replace('# USER_CODE_HERE', code);

                // Replace test input placeholder
                // For Python, we need to inject the input as a string literal
                if (language === 'python') {
                    finalCode = finalCode.replace("'__TEST_INPUT__'", `'${inputArgs.replace(/'/g, "\\'")}'`);
                } else {
                    // For JavaScript, inject as is
                    finalCode = finalCode.replace('__TEST_INPUT__', JSON.stringify(inputArgs));
                }
            }

            // When using driver templates, input is already in the code
            // Don't pass it as stdin (empty string instead)
            const stdinInput = driverTemplate ? '' : inputArgs;
            const result = await executeCode(finalCode, languageId, stdinInput);

            // Normalize output (trim whitespace and normalize line breaks)
            const actualOutput = (result.stdout || '').trim().replace(/\r\n/g, '\n');
            const expectedOutput = testCase.expectedOutput.trim().replace(/\r\n/g, '\n');

            results.push({
                passed: actualOutput === expectedOutput && !result.stderr && result.status?.id === 3,
                input: testCase.input,
                expectedOutput: expectedOutput,
                actualOutput: actualOutput,
                error: result.stderr || (result.status?.id !== 3 ? result.status?.description : null),
                status: result.status?.description
            });

        } catch (error) {
            results.push({
                passed: false,
                input: testCase.input,
                expectedOutput: testCase.expectedOutput,
                actualOutput: '',
                error: error.message,
                status: 'Error'
            });
        }
    }

    return results;
}

/* =========================================
   GET /api/leaderboard
   Get top users by coins
   ========================================= */
router.get('/leaderboard', async (req, res) => {
    try {
        const top = await getLeaderboard();
        res.json({
            success: true,
            leaderboard: top
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

/* =========================================
   GET /api/user/progress/:userId
   Get user's progress and stats
   ========================================= */
router.get('/user/progress/:userId', async (req, res) => {
    try {
        const { userId } = req.params;
        const progress = await getUserProgress(userId);

        res.json({
            success: true,
            coins: progress.coins,
            solved: progress.problemsSolved,
            challenges: progress.solvedChallenges,
            stats: progress.stats
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

module.exports = router;
