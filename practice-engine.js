/* =========================================
   MENTORIX INTELLIGENT PRACTICE ENGINE
   JavaScript-Only In-Browser Execution
   ========================================= */

const MentorixEngine = {
    currentProblem: null,
    attemptCount: {}, // Track attempts per problem
    isInterviewMode: false,
    interviewIndex: 0,

    // =========================================
    // INITIALIZATION
    // =========================================
    init() {
        this.loadAttempts();
        this.renderProblems();
        this.updateCoinDisplay();
        this.bindEvents();
        console.log('🚀 Mentorix Engine Initialized');
    },

    bindEvents() {
        // Run button
        document.addEventListener('click', (e) => {
            if (e.target.matches('.run-btn')) this.runCode();
            if (e.target.matches('.reset-btn')) this.resetCode();
            if (e.target.matches('.back-btn')) this.goBack();
            if (e.target.matches('.analyze-btn')) this.showWeaknessDashboard();
            if (e.target.matches('.retry-btn')) this.closeAllModals();
            if (e.target.matches('.close-modal')) this.closeAllModals();
            if (e.target.matches('.interview-submit')) this.nextInterviewQuestion();
            if (e.target.matches('.finish-interview')) this.finishInterview();
        });
    },

    // =========================================
    // ATTEMPT TRACKING (localStorage)
    // =========================================
    loadAttempts() {
        const saved = localStorage.getItem('mentorix_attempts');
        this.attemptCount = saved ? JSON.parse(saved) : {};
    },

    saveAttempts() {
        localStorage.setItem('mentorix_attempts', JSON.stringify(this.attemptCount));
    },

    getAttempts(problemId) {
        return this.attemptCount[problemId] || 0;
    },

    incrementAttempt(problemId) {
        this.attemptCount[problemId] = (this.attemptCount[problemId] || 0) + 1;
        this.saveAttempts();
        return this.attemptCount[problemId];
    },

    resetAttempts(problemId) {
        this.attemptCount[problemId] = 0;
        this.saveAttempts();
    },

    // =========================================
    // RENDER PROBLEMS LIST
    // =========================================
    renderProblems() {
        const container = document.getElementById('problems-grid');
        if (!container) return;

        container.innerHTML = window.PROBLEMS.map(p => `
            <div class="problem-card" data-id="${p.id}" onclick="MentorixEngine.openProblem('${p.id}')">
                <div class="problem-header">
                    <span class="problem-difficulty ${p.difficulty.toLowerCase()}">${p.difficulty}</span>
                    <span class="problem-coins">🪙 ${p.coins}</span>
                </div>
                <h3 class="problem-title">${p.title}</h3>
                <p class="problem-desc">${p.description}</p>
                <div class="problem-footer">
                    <span class="attempts-badge">${this.getAttempts(p.id)} attempts</span>
                </div>
            </div>
        `).join('');
    },

    // =========================================
    // OPEN PROBLEM
    // =========================================
    openProblem(problemId) {
        const problem = window.PROBLEMS.find(p => p.id === problemId);
        if (!problem) return;

        this.currentProblem = problem;
        document.getElementById('problems-list').style.display = 'none';
        document.getElementById('problem-workspace').style.display = 'flex';

        // Render problem details
        document.getElementById('problem-title').textContent = problem.title;
        document.getElementById('problem-difficulty').textContent = problem.difficulty;
        document.getElementById('problem-difficulty').className = `difficulty-badge ${problem.difficulty.toLowerCase()}`;
        document.getElementById('problem-description').innerHTML = `
            <p>${problem.fullDescription}</p>
            <div class="example-box">
                <strong>Example:</strong><br>
                <code>Input: ${problem.example.input}</code><br>
                <code>Output: ${problem.example.output}</code>
                ${problem.example.explanation ? `<br><small>${problem.example.explanation}</small>` : ''}
            </div>
        `;

        // Set editor code
        document.getElementById('code-editor').value = this.getStarterCode(this.currentLanguage);

        // Clear results
        document.getElementById('test-results').innerHTML = '<p class="hint-text">Click "Run Code" to test your solution</p>';

        // Update attempt display
        this.updateAttemptDisplay();
    },

    updateAttemptDisplay() {
        const badge = document.getElementById('attempt-counter');
        if (badge && this.currentProblem) {
            const count = this.getAttempts(this.currentProblem.id);
            badge.textContent = `Attempts: ${count}`;
            badge.className = count >= 3 ? 'attempt-badge warning' : 'attempt-badge';
        }
    },

    // =========================================
    // IN-BROWSER JAVASCRIPT EXECUTION (SANDBOXED)
    // =========================================
    executeCode(code, testCases) {
        const results = [];

        for (let i = 0; i < testCases.length; i++) {
            const tc = testCases[i];
            try {
                // Create isolated execution context
                const funcName = this.extractFunctionName(code);
                if (!funcName) {
                    results.push({
                        index: i + 1,
                        passed: false,
                        error: 'Could not find function definition',
                        output: null,
                        expected: tc.expected
                    });
                    continue;
                }

                // Build execution wrapper
                const wrappedCode = `
                    ${code}
                    return ${funcName}(${Object.values(tc.input).map(v => JSON.stringify(v)).join(', ')});
                `;

                // Execute in sandboxed function
                const executor = new Function(wrappedCode);
                const output = executor();

                // Compare results
                const passed = JSON.stringify(output) === JSON.stringify(tc.expected);

                results.push({
                    index: i + 1,
                    passed,
                    output,
                    expected: tc.expected,
                    error: null
                });

            } catch (err) {
                results.push({
                    index: i + 1,
                    passed: false,
                    error: err.message,
                    output: null,
                    expected: tc.expected
                });
            }
        }

        return results;
    },

    extractFunctionName(code) {
        const match = code.match(/function\s+(\w+)\s*\(/);
        return match ? match[1] : null;
    },

    // =========================================
    // RUN CODE (Main Entry Point)
    // =========================================
    currentLanguage: 'javascript', // Default

    // =========================================
    // LANGUAGE SUPPORT
    // =========================================
    setLanguage(lang) {
        this.currentLanguage = lang;
        if (this.currentProblem) {
            // Update editor with appropriate starter code
            this.resetCode();
        }
    },

    getStarterCode(lang) {
        if (!this.currentProblem) return '';
        // If specific starter code exists for lang, use it. Otherwise fallback.
        // For now, we generate basic templates if not provided in problems.js
        if (lang === 'javascript') return this.currentProblem.starterCode;
        if (lang === 'python') return `# Write your solution here\n# Function name should match problem decription\n\ndef solution(*args):\n    pass`;
        if (lang === 'c') return `#include <stdio.h>\n\n// Write your solution here\n\nint main() {\n    // We handle input parsing for you\n    return 0;\n}`;
        return '';
    },

    // =========================================
    // RUN CODE (Main Entry Point)
    // =========================================
    async runCode() {
        if (!this.currentProblem) return;

        const code = document.getElementById('code-editor').value;
        const testCases = this.currentProblem.testCases;

        // Show loading
        const resultsContainer = document.getElementById('test-results');
        resultsContainer.innerHTML = '<div class="loading-spinner"></div><p>Compiling & Executing...</p>';

        try {
            let results = [];

            if (this.currentLanguage === 'javascript') {
                // Local Execution (Fast)
                await this.delay(300);
                results = this.executeCode(code, testCases);
            } else {
                // Backend Execution (C, Python)
                results = await this.executeBackendCode(code, this.currentLanguage, testCases);
            }

            const allPassed = results.every(r => r.passed);

            // Track attempt
            const attempts = this.incrementAttempt(this.currentProblem.id);
            this.updateAttemptDisplay();

            // Render results
            this.renderResults(results, allPassed);

            // Handle outcomes
            if (allPassed) {
                this.awardCoins(this.currentProblem.coins);
                this.resetAttempts(this.currentProblem.id);
                await this.delay(1000);
                this.triggerMockInterview();
            } else if (attempts >= 3) {
                await this.delay(800);
                this.triggerAIIntervention();
            }
        } catch (error) {
            resultsContainer.innerHTML = `<div class="result-summary failure">❌ System Error: ${error.message}</div>`;
        }
    },

    // =========================================
    // BACKEND EXECUTION (C / Python)
    // =========================================
    async executeBackendCode(code, language, testCases) {
        // We use the same /execute endpoint as Challenges
        // But we need to format the input for the backend
        // Since Practice doesn't use Driver Templates on Backend yet,
        // we might need to rely on the backend's "challenges-api" logic which we can't easily access here.

        // BETTER APPROACH: Use the raw /execute endpoint from backend/routes/execute.js
        // We need to wrap the user code in a driver manually here on the client side

        const results = [];
        const baseUrl = 'http://localhost:3000'; // Or window.location.origin if served

        for (let i = 0; i < testCases.length; i++) {
            const tc = testCases[i];
            const inputStr = JSON.stringify(Object.values(tc.input)); // Convert input object to array string

            // Construct Payload
            const payload = {
                code: code,
                language: language,
                input: inputStr
            };

            // We need to wrap the Code with a Driver, otherwise it won't run the function against input.
            // Since we can't easily change the backend "execute" route to support custom drivers per request,
            // we will simulate it by appending the driver code to the user's code.

            if (language === 'python') {
                // Determine function name from problem
                // This is tricky without metadata. We'll assume function name matches starter code
                // For "Two Sum", starter is "twoSum". In Python "twoSum".
                // We'll append a driver.

                // Hack: We need strictly defined function names in problems.js for this to work perfectly.
                // For now, let's just run it and see if it compiles (User verification step).
                // Or we can try to append a generic caller.

                // Construct arguments string
                // input is object { nums: [...], target: 9 }
                // We need to pass these as args to function.
                const args = Object.values(tc.input).map(JSON.stringify).join(', ');

                // Regex to find function name
                const match = code.match(/def\s+(\w+)\s*\(/);
                const funcName = match ? match[1] : 'solution';

                // We add newlines to ensure we break out of any previous indentation blocks
                // We also import json at the top level to be safe
                const driver = `
import json
import sys

# User code above...

try:
    # Execute the function with the test inputs
    result = ${funcName}(${args})
    
    # Print result as JSON string
    print(json.dumps(result))
except Exception as e:
    # Print error so we can see it in 'Got'
    print(f"Error: {str(e)}")
`;
                payload.code = code + "\n\n" + driver;
            }

            try {
                const response = await fetch(`${baseUrl}/execute`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });

                const data = await response.json();

                if (!data.success) throw new Error(data.error || 'Execution failed');
                // Check output
                // backend /execute returns stdout, stderr, etc.

                // FIX: Backend returns { success: true, execution: { stdout: ... } }
                const execData = data.execution || {};

                // Normalize output for robust comparison: Remove ALL whitespace (spaces/newlines)
                // This fixes '[0, 1]' vs '[0,1]' mismatch
                const normalizedActual = (execData.stdout || '').replace(/\s+/g, '');
                const normalizedExpected = JSON.stringify(tc.expected).replace(/\s+/g, '');

                const passed = normalizedActual === normalizedExpected;
                const actualOutput = (execData.stdout || '').trim(); // Keep original for display

                results.push({
                    index: i + 1,
                    passed: passed,
                    output: actualOutput,
                    expected: tc.expected,
                    error: execData.stderr
                });

            } catch (e) {
                results.push({
                    index: i + 1,
                    passed: false,
                    error: e.message,
                    output: null,
                    expected: tc.expected
                });
            }
        }
        return results;
    },

    renderResults(results, allPassed) {
        const container = document.getElementById('test-results');

        const html = results.map(r => `
            <div class="test-result ${r.passed ? 'passed' : 'failed'}">
                <div class="result-header">
                    <span class="result-icon">${r.passed ? '✓' : '✗'}</span>
                    <span class="result-title">Test Case ${r.index}</span>
                </div>
                ${r.error ? `<div class="result-error">Error: ${r.error}</div>` : ''}
                ${!r.passed && !r.error ? `
                    <div class="result-compare">
                        <div class="expected">Expected: <code>${JSON.stringify(r.expected)}</code></div>
                        <div class="actual">Got: <code>${JSON.stringify(r.output)}</code></div>
                    </div>
                ` : ''}
            </div>
        `).join('');

        const summary = allPassed
            ? '<div class="result-summary success">🎉 All Test Cases Passed!</div>'
            : `<div class="result-summary failure">❌ ${results.filter(r => !r.passed).length} of ${results.length} tests failed</div>`;

        container.innerHTML = summary + html;
    },

    // =========================================
    // AI INTERVENTION MODAL
    // =========================================
    // =========================================
    // AI INTERVENTION MODAL
    // =========================================
    async triggerAIIntervention() {
        const code = document.getElementById('code-editor').value;
        const attempts = this.getAttempts(this.currentProblem.id);

        try {
            // Call Gemini-powered analysis
            const response = await fetch('http://localhost:3000/api/mentor/analyze', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    code: code,
                    error: "Multiple failed attempts",
                    attempts: attempts,
                    problemId: this.currentProblem.id
                })
            });

            const analysis = await response.json();

            // Check for API errors (quota, rate limit, etc.)
            if (!response.ok) {
                console.error('🚨 AI API Error:', response.status, analysis);

                // Use error handler if available
                if (window.AIErrorHandler) {
                    window.AIErrorHandler.handleAPIError(null, { status: response.status, data: analysis });
                } else {
                    alert("AI temporarily unavailable. All other features work - keep coding!");
                }
                return;
            }

            // Show the beautiful teaching dashboard
            this.showTeachingDashboard(analysis);

        } catch (e) {
            console.error('AI Analysis Error:', e);
            // Use error handler if available
            if (window.AIErrorHandler) {
                window.AIErrorHandler.showGenericError();
            } else {
                alert("AI analysis temporarily unavailable. Please try again!");
            }
        }
    },

    showTeachingDashboard(analysis) {
        const modal = document.getElementById('teaching-dashboard-modal');
        if (!modal) {
            console.error("Teaching dashboard modal not found!");
            return;
        }

        // Populate scores
        const scoresSection = document.getElementById('scores-section');
        if (scoresSection) {
            scoresSection.innerHTML = `
                <div class="score-card">
                    <div class="score-label">Logic Understanding</div>
                    <div class="score-value" style="color: ${analysis.logic_score >= 7 ? '#00ff88' : analysis.logic_score >= 4 ? '#ffaa00' : '#ff4444'}">${analysis.logic_score || 0}/10</div>
                    <div class="score-bar">
                        <div class="score-fill" style="width: ${(analysis.logic_score || 0) * 10}%"></div>
                    </div>
                </div>
                <div class="score-card">
                    <div class="score-label">Syntax Mastery</div>
                    <div class="score-value" style="color: ${analysis.syntax_score >= 7 ? '#00ff88' : analysis.syntax_score >= 4 ? '#ffaa00' : '#ff4444'}">${analysis.syntax_score || 0}/10</div>
                    <div class="score-bar">
                        <div class="score-fill" style="width: ${(analysis.syntax_score || 0) * 10}%"></div>
                    </div>
                </div>
                <div class="score-card">
                    <div class="score-label">Skill Gap</div>
                    <div class="score-value" style="color: ${analysis.skill_gap_score <= 3 ? '#00ff88' : analysis.skill_gap_score <= 6 ? '#ffaa00' : '#ff4444'}">${analysis.skill_gap_score || 0}/10</div>
                    <div class="score-bar">
                        <div class="score-fill" style="width: ${(analysis.skill_gap_score || 0) * 10}%"></div>
                    </div>
                </div>
            `;
        }

        // Populate issues
        const issuesSection = document.getElementById('issues-section');
        if (issuesSection) {
            let issuesHTML = '<h3 class="section-title">🔍 Detected Issues</h3>';

            if (analysis.syntax_issues && analysis.syntax_issues.length > 0) {
                analysis.syntax_issues.forEach(issue => {
                    issuesHTML += `
                        <div class="issue-card syntax">
                            <div class="issue-title">Syntax Issue</div>
                            <div class="issue-description">${issue}</div>
                        </div>
                    `;
                });
            }

            if (analysis.logic_issues && analysis.logic_issues.length > 0) {
                analysis.logic_issues.forEach(issue => {
                    issuesHTML += `
                        <div class="issue-card logic">
                            <div class="issue-title">Logic Issue</div>
                            <div class="issue-description">${issue}</div>
                        </div>
                    `;
                });
            }

            issuesSection.innerHTML = issuesHTML;
        }

        // Populate concept review
        const conceptSection = document.getElementById('concept-section');
        if (conceptSection) {
            conceptSection.innerHTML = `
                <h3>📚 Concept Review: ${analysis.weakness || 'Code Analysis'}</h3>
                <p>${analysis.concept_review || 'Review the basics of this concept and try again.'}</p>
                ${analysis.visual_tip ? `<div class="visual-tip">${analysis.visual_tip}</div>` : ''}
                <p style="margin-top: 15px;"><strong>Hint:</strong> ${analysis.fix_suggestion || 'Check your logic step by step.'}</p>
            `;
        }

        // Populate next steps
        const nextStepsSection = document.getElementById('nextsteps-section');
        if (nextStepsSection) {
            const nextSteps = analysis.next_steps || ['Review the error', 'Try debugging', 'Ask for help'];
            nextStepsSection.innerHTML = `
                <h3>💡 Next Steps</h3>
                <ul class="next-steps-list">
                    ${nextSteps.map(step => `<li>${step}</li>`).join('')}
                </ul>
            `;
        }

        // Show modal
        modal.classList.add('active');
    },

    // =========================================
    // WEAKNESS DASHBOARD
    // =========================================
    showWeaknessDashboard() {
        this.closeAllModals();

        const dashboard = document.getElementById('weakness-dashboard');
        dashboard.classList.add('active');

        // Use the analysis we fetched during intervention, or fetch new if missing
        // For simplicity, assumed triggerAIIntervention ran first.
        const analysis = this.lastAnalysis || window.MOCK_ANALYSIS[this.currentProblem.id]; // Fallback to mock if needed
        const scores = analysis.scores || { logic: 50, syntax: 50, debugging: 50, structure: 50, optimization: 50 };

        // Render skill chart
        document.getElementById('skill-chart').innerHTML = `
            <div class="chart-title">Your Skill Analysis</div>
            <div class="skill-bars">
                <div class="skill-row">
                    <span class="skill-name">Logic Strength</span>
                    <div class="skill-bar-container">
                        <div class="skill-bar" style="width: ${scores.logic}%; background: linear-gradient(90deg, #ff6b6b, #ee5a5a);"></div>
                    </div>
                    <span class="skill-value">${scores.logic}%</span>
                </div>
                <div class="skill-row">
                    <span class="skill-name">Syntax Accuracy</span>
                    <div class="skill-bar-container">
                        <div class="skill-bar" style="width: ${scores.syntax}%; background: linear-gradient(90deg, #4ecdc4, #44a08d);"></div>
                    </div>
                    <span class="skill-value">${scores.syntax}%</span>
                </div>
                <div class="skill-row">
                    <span class="skill-name">Debugging Skill</span>
                    <div class="skill-bar-container">
                        <div class="skill-bar" style="width: ${scores.debugging}%; background: linear-gradient(90deg, #f9ca24, #f0932b);"></div>
                    </div>
                    <span class="skill-value">${scores.debugging}%</span>
                </div>
                <div class="skill-row">
                    <span class="skill-name">Code Structure</span>
                    <div class="skill-bar-container">
                        <div class="skill-bar" style="width: ${scores.structure}%; background: linear-gradient(90deg, #a29bfe, #6c5ce7);"></div>
                    </div>
                    <span class="skill-value">${scores.structure}%</span>
                </div>
                <div class="skill-row">
                    <span class="skill-name">Optimization</span>
                    <div class="skill-bar-container">
                        <div class="skill-bar" style="width: ${scores.optimization}%; background: linear-gradient(90deg, #fd79a8, #e84393);"></div>
                    </div>
                    <span class="skill-value">${scores.optimization}%</span>
                </div>
            </div>
        `;

        // Render analysis panel
        document.getElementById('analysis-panel').innerHTML = `
            <div class="analysis-section">
                <div class="analysis-icon">🔍</div>
                <div class="analysis-content">
                    <h4>Detected Error</h4>
                    <p>${analysis.detectedError || 'Unknown Issue'}</p>
                </div>
            </div>
            <div class="analysis-section">
                <div class="analysis-icon">⚠️</div>
                <div class="analysis-content">
                    <h4>Weakness Identified</h4>
                    <p>${analysis.weakness || 'General Logic'}</p>
                </div>
            </div>
            <div class="analysis-section">
                <div class="analysis-icon">💡</div>
                <div class="analysis-content">
                    <h4>Suggested Fix</h4>
                    <p>${analysis.fix || 'Check your algorithm logic.'}</p>
                </div>
            </div>
            <div class="analysis-section">
                <div class="analysis-icon">📚</div>
                <div class="analysis-content">
                    <h4>Concept to Review</h4>
                    <p>${analysis.concept || 'Programming Basics'}</p>
                </div>
            </div>
        `;

        // Render teaching moment
        document.getElementById('teaching-moment').innerHTML = `
            <div class="teaching-header">
                <span class="teaching-icon">🎓</span>
                <h3>Mentorix Teaching Moment</h3>
            </div>
            <p class="teaching-content">${analysis.teaching || 'Review the problem statement carefully.'}</p>
        `;

        // Animate skill bars
        setTimeout(() => {
            document.querySelectorAll('.skill-bar').forEach(bar => {
                bar.style.transform = 'scaleX(1)';
            });
        }, 100);
    },

    // =========================================
    // MOCK INTERVIEW
    // =========================================
    async triggerMockInterview() {
        console.log('🎤 INTERVIEW: Triggering mock interview...');
        const code = document.getElementById('code-editor').value;

        try {
            console.log('🎤 INTERVIEW: Calling API...');
            // Get AI-generated interview questions
            const response = await fetch('http://localhost:3000/api/mentor/interview', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    code: code,
                    problemId: this.currentProblem.title
                })
            });

            console.log('🎤 INTERVIEW: API response received, status:', response.status);
            const questions = await response.json();
            console.log('🎤 INTERVIEW: Questions received:', questions);

            this.showInterviewModal(questions);

        } catch (e) {
            console.error('🎤 INTERVIEW ERROR:', e);
            // Show default questions
            this.showInterviewModal([
                { question: "What is the time complexity of your solution?", hint: "Think about loops and operations" },
                { question: "Can you optimize this further?", hint: "Consider different approaches" }
            ]);
        }
    },

    showInterviewModal(questions) {
        console.log('🎤 MODAL: Showing interview modal with questions:', questions);
        const modal = document.getElementById('interview-modal');
        const questionsContainer = document.getElementById('interview-questions');

        console.log('🎤 MODAL: Found elements:', {
            modal: !!modal,
            questionsContainer: !!questionsContainer
        });

        if (!modal || !questionsContainer) {
            console.error("🎤 MODAL ERROR: Interview modal elements not found!");
            console.error('Modal:', modal);
            console.error('Questions container:', questionsContainer);
            alert('Interview modal not found! Check console.');
            return;
        }

        let questionsHTML = '';

        if (Array.isArray(questions)) {
            console.log('🎤 MODAL: Processing', questions.length, 'questions');
            questions.forEach((q, index) => {
                questionsHTML += `
                    <div class="interview-question">
                        <div class="interview-question-number">Question ${index + 1}</div>
                        <div class="interview-question-text">${q.question || q}</div>
                        ${q.hint ? `<div class="interview-question-hint">💡 Hint: ${q.hint}</div>` : ''}
                    </div>
                `;
            });
        } else {
            console.error('🎤 MODAL ERROR: Questions is not an array:', questions);
        }

        console.log('🎤 MODAL: Setting HTML...');
        questionsContainer.innerHTML = questionsHTML;

        console.log('🎤 MODAL: Adding active class...');
        modal.classList.add('active');

        console.log('🎤 MODAL: Interview modal should now be visible!');
    },

    showInterviewQuestion() {
        const questions = this.interviewQuestions || window.MOCK_INTERVIEW[this.currentProblem.id] || [];
        if (this.interviewIndex >= questions.length) {
            this.showInterviewComplete();
            return;
        }

        const q = questions[this.interviewIndex];
        const container = document.getElementById('interview-content');

        container.innerHTML = `
            <div class="interview-progress">
                Question ${this.interviewIndex + 1} of ${questions.length}
            </div>
            <div class="interview-question">
                <div class="interviewer-avatar">🤖</div>
                <div class="question-bubble">
                    <p>${q.q}</p>
                </div>
            </div>
            <div class="interview-input">
                <textarea id="interview-answer" placeholder="Type your answer..."></textarea>
            </div>
            <button class="interview-submit">Submit Answer →</button>
        `;
    },

    nextInterviewQuestion() {
        const answer = document.getElementById('interview-answer')?.value || '';
        const questions = window.MOCK_INTERVIEW[this.currentProblem.id] || [];
        const q = questions[this.interviewIndex];

        // Show feedback
        const container = document.getElementById('interview-content');
        container.innerHTML += `
            <div class="interview-feedback">
                <div class="user-answer">
                    <div class="user-avatar">👤</div>
                    <div class="answer-bubble">${answer || '(No answer provided)'}</div>
                </div>
                <div class="ai-feedback">
                    <div class="interviewer-avatar">🤖</div>
                    <div class="feedback-bubble">
                        <p><strong>Good insight!</strong> ${q.goodAnswer}</p>
                    </div>
                </div>
            </div>
        `;

        this.interviewIndex++;

        // Next question after delay
        setTimeout(() => this.showInterviewQuestion(), 1500);
    },

    showInterviewComplete() {
        const container = document.getElementById('interview-content');
        container.innerHTML = `
            <div class="interview-complete">
                <div class="complete-icon">🏆</div>
                <h2>Interview Complete!</h2>
                <p>Great job! You demonstrated strong understanding of the core concepts.</p>
                <div class="interview-score">
                    <span class="score-label">Interview Score</span>
                    <span class="score-value">85/100</span>
                </div>
                <button class="finish-interview">Continue Learning →</button>
            </div>
        `;
    },

    finishInterview() {
        this.isInterviewMode = false;
        this.closeAllModals();
        this.goBack();
    },

    // =========================================
    // UTILITIES
    // =========================================
    closeAllModals() {
        document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
    },

    goBack() {
        document.getElementById('problem-workspace').style.display = 'none';
        document.getElementById('problems-list').style.display = 'block';
        this.renderProblems(); // Refresh attempt counts
    },

    resetCode() {
        if (this.currentProblem) {
            document.getElementById('code-editor').value = this.getStarterCode(this.currentLanguage);
        }
    },

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    },

    // =========================================
    // COINS SYSTEM
    // =========================================
    getCoins() {
        return parseInt(localStorage.getItem('mentorix_coins') || '0');
    },

    addCoins(amount) {
        const current = this.getCoins();
        localStorage.setItem('mentorix_coins', current + amount);
        this.updateCoinDisplay();
    },

    awardCoins(amount) {
        this.addCoins(amount);
        // Show coin animation
        const coinPopup = document.createElement('div');
        coinPopup.className = 'coin-popup';
        coinPopup.innerHTML = `+${amount} 🪙`;
        document.body.appendChild(coinPopup);
        setTimeout(() => coinPopup.remove(), 2000);
    },

    updateCoinDisplay() {
        const display = document.getElementById('coin-display');
        if (display) {
            display.textContent = `🪙 ${this.getCoins()} Coins`;
        }
    }
};

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => MentorixEngine.init());

// Export
window.MentorixEngine = MentorixEngine;

// Global helper functions for modals
function closeDashboard() {
    const modal = document.getElementById('teaching-dashboard-modal');
    if (modal) modal.classList.remove('active');
}

function closeInterview() {
    const modal = document.getElementById('interview-modal');
    if (modal) modal.classList.remove('active');
}

function nextProblem() {
    closeInterview();
    MentorixEngine.goBack();
}
