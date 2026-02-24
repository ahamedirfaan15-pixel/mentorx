/* =========================================
   MULTI-LANGUAGE PRACTICE UI - MENTORIX INTELLIGENT ENGINE
   ========================================= */

const PracticeUIMultiLang = {
    currentProblem: null,
    currentLanguage: 'c', // Default
    attempts: 0,
    maxHints: 4,
    problemId: 'default', // Can be dynamic later
    codeStorage: {}, // Stores code per problem per language

    init: () => {
        PracticeUIMultiLang.updateCoinDisplay();
        PracticeUIMultiLang.renderProblems();

        // Support TAB in editor
        const editor = document.getElementById('code-editor');
        if (editor) {
            editor.addEventListener('keydown', (e) => {
                if (e.key === 'Tab') {
                    e.preventDefault();
                    const start = editor.selectionStart;
                    const end = editor.selectionEnd;
                    editor.value = editor.value.substring(0, start) + '    ' + editor.value.substring(end);
                    editor.selectionStart = editor.selectionEnd = start + 4;
                }
            });
        }
    },

    updateCoinDisplay: () => {
        const coins = parseInt(localStorage.getItem('userCoins') || '0');
        const coinEl = document.getElementById('coin-count');
        if (coinEl) coinEl.textContent = coins;
    },

    getSolvedProblems: () => {
        return JSON.parse(localStorage.getItem('solvedProblems') || '[]');
    },

    markProblemSolved: (problemId) => {
        const solved = PracticeUIMultiLang.getSolvedProblems();
        if (!solved.includes(problemId)) {
            solved.push(problemId);
            localStorage.setItem('solvedProblems', JSON.stringify(solved));
        }
    },

    awardCoins: (amount) => {
        const current = parseInt(localStorage.getItem('userCoins') || '0');
        localStorage.setItem('userCoins', (current + amount).toString());
        PracticeUIMultiLang.updateCoinDisplay();
    },

    renderProblems: async () => {
        const grid = document.getElementById('problems-grid');
        if (!grid) return;

        let problems = [];
        try {
            const baseUrl = window.API_BASE_URL || 'http://localhost:3000';
            const response = await fetch(`${baseUrl}/api/challenges/python`); // For now, default to python or adjust
            const data = await response.json();
            if (data.success) {
                problems = data.challenges;
            }
        } catch (error) {
            console.error('Error fetching problems:', error);
            problems = window.PROBLEMS_MULTILANG || [];
        }

        const solvedProblems = PracticeUIMultiLang.getSolvedProblems();

        grid.innerHTML = problems.map(problem => {
            const isSolved = solvedProblems.includes(problem.id);
            return `
                <div class="problem-card ${isSolved ? 'solved' : ''}" onclick="PracticeUIMultiLang.openProblem('${problem.id}')">
                    <div class="problem-card-header">
                        <div>
                            <div class="problem-card-title">${problem.title}</div>
                        </div>
                        <div class="difficulty-badge ${problem.difficulty}">${problem.difficulty}</div>
                    </div>
                    <div class="problem-description-preview">${problem.description}</div>
                    <div class="problem-card-footer">
                        <div class="problem-reward">🪙 +${problem.coins}</div>
                        ${isSolved ? '<div class="problem-status">✓ Solved</div>' : ''}
                    </div>
                </div>
            `;
        }).join('');
    },

    openProblem: (problemId) => {
        const problems = window.PROBLEMS_MULTILANG || [];
        const problem = problems.find(p => p.id === problemId);
        if (!problem) return;

        PracticeUIMultiLang.currentProblem = problem;
        PracticeUIMultiLang.currentLanguage = 'python'; // Reset to default
        PracticeUIMultiLang.attempts = 0; // Reset attempts for this session

        // Hide problems list, show workspace
        document.getElementById('problems-list-view').style.display = 'none';
        document.getElementById('problem-workspace').style.display = 'flex';

        // Render problem content
        const solvedProblems = PracticeUIMultiLang.getSolvedProblems();
        const isSolved = solvedProblems.includes(problem.id);

        document.getElementById('problem-content').innerHTML = `
            <h2>${problem.title}</h2>
            <div class="problem-meta">
                <div class="difficulty-badge ${problem.difficulty}">${problem.difficulty}</div>
                <div class="problem-reward">🪙 +${problem.coins} ${isSolved ? '(Already Earned)' : ''}</div>
            </div>
            <h3>Description</h3>
            <p>${problem.fullDescription}</p>
            
            <h3>Examples</h3>
            ${problem.examples.map((ex, i) => `
                <p><strong>Example ${i + 1}:</strong></p>
                <pre><strong>Input:</strong> ${ex.input}
<strong>Output:</strong> ${ex.output}${ex.explanation ? '\n<strong>Explanation:</strong> ' + ex.explanation : ''}</pre>
            `).join('')}
            
            <h3>Constraints</h3>
            <ul>
                ${problem.constraints.map(c => `<li>${c}</li>`).join('')}
            </ul>
        `;

        // Set language selector and load code
        const languageSelect = document.getElementById('language-select');
        if (languageSelect) {
            languageSelect.value = 'python';
        }

        PracticeUIMultiLang.loadCodeForLanguage('python');

        // Hide test results
        document.getElementById('test-results').style.display = 'none';
    },

    switchLanguage: (language) => {
        if (!PracticeUIMultiLang.currentProblem) return;

        // Save current code before switching
        PracticeUIMultiLang.saveCurrentCode();

        // Update current language
        PracticeUIMultiLang.currentLanguage = language;

        // Load code for new language
        PracticeUIMultiLang.loadCodeForLanguage(language);

        // Hide test results when switching
        document.getElementById('test-results').style.display = 'none';
    },

    saveCurrentCode: () => {
        const editor = document.getElementById('code-editor');
        if (!editor || !PracticeUIMultiLang.currentProblem) return;

        const key = `problem_${PracticeUIMultiLang.currentProblem.id}_${PracticeUIMultiLang.currentLanguage}`;
        PracticeUIMultiLang.codeStorage[key] = editor.value;
    },

    loadCodeForLanguage: (language) => {
        const editor = document.getElementById('code-editor');
        if (!editor || !PracticeUIMultiLang.currentProblem) return;

        const key = `problem_${PracticeUIMultiLang.currentProblem.id}_${language}`;

        // Check if user has saved code for this language
        if (PracticeUIMultiLang.codeStorage[key]) {
            editor.value = PracticeUIMultiLang.codeStorage[key];
        } else {
            // Load starter code
            const starterCode = PracticeUIMultiLang.currentProblem.starterCode[language];
            editor.value = starterCode || '// No starter code available';
        }
    },

    closeProblem: () => {
        document.getElementById('problems-list-view').style.display = 'block';
        document.getElementById('problem-workspace').style.display = 'none';
        PracticeUIMultiLang.currentProblem = null;
        PracticeUIMultiLang.codeStorage = {}; // Clear code storage
    },

    resetCode: () => {
        if (!PracticeUIMultiLang.currentProblem) return;

        const starterCode = PracticeUIMultiLang.currentProblem.starterCode[PracticeUIMultiLang.currentLanguage];
        document.getElementById('code-editor').value = starterCode || '';

        // Clear from storage
        const key = `problem_${PracticeUIMultiLang.currentProblem.id}_${PracticeUIMultiLang.currentLanguage}`;
        delete PracticeUIMultiLang.codeStorage[key];

        document.getElementById('test-results').style.display = 'none';
    },

    updateConsole: (msg, type) => {
        // Helper to update the output console if visible
        // For now, simpler error/success display
        console.log(`[${type}] ${msg}`);
        // Can be enhanced to update a specific DOM element if needed
    },

    runCode: async () => {
        if (!PracticeUIMultiLang.currentProblem) return;

        const runBtn = document.querySelector('.run-btn');
        if (runBtn) runBtn.disabled = true;

        const code = document.getElementById('code-editor').value;
        const language = PracticeUIMultiLang.currentLanguage;
        const testCases = PracticeUIMultiLang.currentProblem.testCases;

        // Show loading
        PracticeUIMultiLang.showLoading();

        try {
            console.log('🚀 SENDING TO BACKEND:', {
                url: `${window.API_BASE_URL}/execute-batch`,
                language: language,
                codeLength: code.length
            });
            alert(`DEBUG: Sending language="${language}" to ${window.API_BASE_URL}`);

            const response = await fetch(`${window.API_BASE_URL}/execute-batch`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    code: code,
                    language: language,
                    testCases: testCases.map(tc => ({
                        input: tc.input,
                        expected: tc.expected
                    }))
                })
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.message || `Server error (${response.status})`);
            }

            const data = await response.json();

            // Check if backend returned an error status in structured response
            if (data.status === "error") {
                PracticeUIMultiLang.showError(data.message || data.stderr || "Execution failed");
                PracticeUIMultiLang.analyzeFailure(code, data.message || data.stderr);
            } else {

                // MENTOR ENGINE LOGIC START
                let overallSuccess = true;
                let errorMsg = null;

                // Check if any test case failed
                for (const res of data.results) {
                    if (!res.passed) {
                        overallSuccess = false;
                        errorMsg = res.error || `Test Case ${res.index} Failed.\nExpected: ${res.expected}\nGot: ${res.output}`;
                        break;
                    }
                }

                PracticeUIMultiLang.displayResults(data.results, overallSuccess);

                if (overallSuccess) {
                    // Trigger Mock Interview Logic
                    PracticeUIMultiLang.triggerMockInterview();
                } else {
                    // Analyze Failure with Mentor Engine
                    PracticeUIMultiLang.analyzeFailure(code, errorMsg);
                }
                // MENTOR ENGINE LOGIC END
            }
        } catch (error) {
            PracticeUIMultiLang.showError(`Execution Error: ${error.message}`);
            PracticeUIMultiLang.analyzeFailure(code, error.message);
        } finally {
            if (runBtn) {
                runBtn.disabled = false;
                runBtn.innerHTML = `
                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z">
                        </path>
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    Run Code
                `;
            }
        }
    },

    // --- MENTOR ENGINE INTEGRATION ---

    async analyzeFailure(code, errorMsg) {
        PracticeUIMultiLang.attempts++;
        console.log(`Mentor Analysis: Attempt ${PracticeUIMultiLang.attempts}`);

        const baseUrl = window.API_BASE_URL || 'http://localhost:3000';

        try {
            const response = await fetch(`${baseUrl}/api/mentor/analyze`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    code,
                    error: errorMsg,
                    attempts: PracticeUIMultiLang.attempts,
                    problemId: PracticeUIMultiLang.currentProblem ? PracticeUIMultiLang.currentProblem.id : 'default'
                })
            });

            const data = await response.json();

            // Show the teaching dashboard with AI analysis
            PracticeUIMultiLang.showTeachingDashboard(data);

        } catch (err) {
            console.error("Mentor API Error:", err);
            // Show basic error feedback
            alert("AI analysis unavailable. Please check your code and try again!");
        }
    },

    showTeachingDashboard(analysis) {
        const modal = document.getElementById('teaching-dashboard-modal');

        // Populate scores
        const scoresSection = document.getElementById('scores-section');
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

        // Populate issues
        const issuesSection = document.getElementById('issues-section');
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

        // Populate concept review
        const conceptSection = document.getElementById('concept-section');
        conceptSection.innerHTML = `
            <h3>📚 Concept Review: ${analysis.weakness || 'Code Analysis'}</h3>
            <p>${analysis.concept_review || 'Review the basics of this concept and try again.'}</p>
            ${analysis.visual_tip ? `<div class="visual-tip">${analysis.visual_tip}</div>` : ''}
            <p style="margin-top: 15px;"><strong>Hint:</strong> ${analysis.fix_suggestion || 'Check your logic step by step.'}</p>
        `;

        // Populate next steps
        const nextStepsSection = document.getElementById('nextsteps-section');
        const nextSteps = analysis.next_steps || ['Review the error', 'Try debugging', 'Ask for help'];
        nextStepsSection.innerHTML = `
            <h3>💡 Next Steps</h3>
            <ul class="next-steps-list">
                ${nextSteps.map(step => `<li>${step}</li>`).join('')}
            </ul>
        `;

        // Show modal
        modal.classList.add('active');
    },

    displayMentorFeedback(data) {
        const { feedback, struggleDetected, stats } = data;

        // Try to find the chat panel in the UI (assuming it's available in practice.html or linked component)
        // If not, we might need to inject a feedback modal or panel
        // For now, let's inject a Feedback Panel overlay if Chat isn't present, or use Chat Panel if available.

        const chatPanel = document.querySelector('.chat-messages');

        if (chatPanel) {
            let html = '';
            if (struggleDetected) {
                // INTERVENTION MODE
                html = `
                    <div class="message ai-message intervention" style="border: 2px solid #ff4444; background: #2a1111; padding: 10px; border-radius: 8px; margin-bottom: 10px;">
                        <strong style="color: #ff4444;">🎓 Teacher Mode Activated</strong><br>
                        ${feedback.message}
                        <hr style="border-color: #555; margin: 8px 0;">
                        <p><strong>Concept:</strong> ${feedback.teaching.concept}</p>
                        <p>${feedback.teaching.explanation}</p>
                        <pre style="background:#000; padding:5px; border-radius:4px;">${feedback.teaching.commonMistake}</pre>
                        <button onclick="PracticeUIMultiLang.showWeaknessDashboard()" style="background:#ff4444; color:white; border:none; padding:5px 10px; margin-top:5px; cursor:pointer; border-radius:4px;">View Weakness Dashboard</button>
                    </div>
                `;
            } else {
                // HINT MODE
                const hintColor = feedback.type === 'error' ? '#ffaa00' : '#00aaff';
                html = `
                    <div class="message ai-message" style="border-left: 4px solid ${hintColor}; background: #1a1a1a; padding: 10px; border-radius: 4px; margin-bottom: 10px;">
                        <strong style="color: ${hintColor};">${feedback.type === 'error' ? '⚠️ Analysis' : `💡 Hint (Level ${feedback.level})`}</strong><br>
                        ${feedback.message}<br>
                        <em style="color: #ccc; display:block; margin-top:5px;">${feedback.hint || feedback.details}</em>
                    </div>
                `;
            }

            const msgDiv = document.createElement('div');
            msgDiv.innerHTML = html;
            chatPanel.appendChild(msgDiv);
            chatPanel.scrollTop = chatPanel.scrollHeight;
        } else {
            console.warn("Chat panel not found for Mentor feedback. Check layout.");
        }
    },

    async triggerMockInterview() {
        console.log("Success! Triggering Mock Interview...");
        const baseUrl = window.API_BASE_URL || 'http://localhost:3000';

        const code = document.getElementById('code-editor').value;

        try {
            const response = await fetch(`${baseUrl}/api/mentor/interview`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    code: code,
                    problemId: PracticeUIMultiLang.currentProblem ? PracticeUIMultiLang.currentProblem.title : 'Coding Problem'
                })
            });

            const questions = await response.json();

            PracticeUIMultiLang.showInterviewModal(questions);

        } catch (err) {
            console.error("Interview API Error:", err);
            // Show default questions on error
            PracticeUIMultiLang.showInterviewModal([
                { question: "What is the time complexity of your solution?", hint: "Think about loops and iterations" },
                { question: "Can you optimize this further?", hint: "Consider different data structures" }
            ]);
        }
    },

    showInterviewModal(questions) {
        const modal = document.getElementById('interview-modal');
        const questionsContainer = document.getElementById('interview-questions');

        let questionsHTML = '';

        if (Array.isArray(questions)) {
            questions.forEach((q, index) => {
                questionsHTML += `
                    <div class="interview-question">
                        <div class="interview-question-number">Question ${index + 1}</div>
                        <div class="interview-question-text">${q.question || q}</div>
                        ${q.hint ? `<div class="interview-question-hint">💡 Hint: ${q.hint}</div>` : ''}
                    </div>
                `;
            });
        }

        questionsContainer.innerHTML = questionsHTML;
        modal.classList.add('active');
    },

    showWeaknessDashboard: () => {
        const modal = document.getElementById('weakness-modal');
        if (modal) modal.style.display = 'flex';
    },

    showLoading: () => {
        const resultsDiv = document.getElementById('test-results');
        const resultsContent = document.getElementById('results-content');
        const runBtn = document.querySelector('.run-btn');

        if (runBtn) {
            // runBtn.innerHTML = `Running...`; // Keep simple to avoid HTML syntax errors in strings
            runBtn.innerHTML = `
                <div class="spinner-sm"></div>
                Running...
            `;
        }

        resultsDiv.style.display = 'block';
        resultsContent.innerHTML = `
            <div class="loading-message">
                <div class="spinner"></div>
                <p>Executing your code securely...</p>
            </div>
        `;
    },

    showError: (message) => {
        const resultsDiv = document.getElementById('test-results');
        const resultsContent = document.getElementById('results-content');

        resultsDiv.style.display = 'block';
        resultsContent.innerHTML = `
            <div class="test-case-result error">
                <div class="test-case-header">
                    <svg fill="none" stroke="#f59e0b" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                    </svg>
                    Execution Error
                </div>
                <div class="test-case-details">
                    ${message}<br><br>
                    <strong>Make sure the backend server is running!</strong><br>
                    Check the console for more details.
                </div>
            </div>
        `;
    },

    displayResults: (results, allPassed) => {
        const resultsDiv = document.getElementById('test-results');
        const resultsContent = document.getElementById('results-content');

        resultsDiv.style.display = 'block';

        let html = '';

        if (allPassed) {
            const solvedProblems = PracticeUIMultiLang.getSolvedProblems();
            const alreadySolved = solvedProblems.includes(PracticeUIMultiLang.currentProblem.id);

            if (!alreadySolved) {
                PracticeUIMultiLang.markProblemSolved(PracticeUIMultiLang.currentProblem.id);
                PracticeUIMultiLang.awardCoins(PracticeUIMultiLang.currentProblem.coins);

                // Log activity
                PracticeUIMultiLang.logActivity(
                    'Problem Solved',
                    `You solved "${PracticeUIMultiLang.currentProblem.title}" and earned ${PracticeUIMultiLang.currentProblem.coins} coins!`
                );

                PracticeUIMultiLang.renderProblems();
            }

            html += `
                <div class="success-message">
                    <h3>🎉 All Tests Passed!</h3>
                    <p>Problem solved successfully!</p>
                    ${!alreadySolved ? `<div class="coin-reward">🪙 +${PracticeUIMultiLang.currentProblem.coins} Coins Earned!</div>` : '<p style="margin-top:8px; color: var(--text-tertiary);">You\'ve already earned coins for this problem.</p>'}
                </div>
            `;
        }

        results.forEach(result => {
            if (result.error) {
                html += `
                    <div class="test-case-result error">
                        <div class="test-case-header">
                            <svg fill="none" stroke="#f59e0b" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                            </svg>
                            Test Case ${result.index}: Error
                        </div>
                        <div class="test-case-details">${result.error}</div>
                    </div>
                `;
            } else if (result.passed) {
                html += `
                    <div class="test-case-result passed">
                        <div class="test-case-header">
                            <svg fill="none" stroke="#10b981" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            Test Case ${result.index}: Passed ✓
                        </div>
                    </div>
                `;
            } else {
                html += `
                    <div class="test-case-result failed">
                        <div class="test-case-header">
                            <svg fill="none" stroke="#ef4444" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                            </svg>
                            Test Case ${result.index}: Failed
                        </div>
                        <div class="test-case-details">
                            Expected: ${result.expected}<br>
                            Got: ${result.output}
                        </div>
                    </div>
                `;
            }
        });

        resultsContent.innerHTML = html;
    },

    logActivity: (title, description) => {
        const logs = JSON.parse(localStorage.getItem('activityLog') || '[]');
        logs.unshift({
            title,
            description,
            timestamp: new Date().toISOString()
        });
        localStorage.setItem('activityLog', JSON.stringify(logs));
    }
};

// Replace existing PracticeUI with multi-language version
window.PracticeUI = PracticeUIMultiLang;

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
    PracticeUIMultiLang.closeProblem();
}
