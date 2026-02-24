/* =========================================
   MENTORIX CODE CHALLENGES ENGINE
   Fully functional in-browser execution
   ========================================= */

const ChallengeEngine = {
    currentLanguage: 'javascript',
    challenges: [],
    currentChallenge: null,
    starterCode: '',
    solvedChallenges: new Set(),
    userCoins: 0,

    // =========================================
    // INITIALIZATION
    // =========================================
    init() {
        console.log('🏆 Mentorix Challenge Engine Initialized');

        // Load saved progress
        this.loadProgress();

        // Setup language filter
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                console.log('🔍 Filter clicked:', e.target.dataset.lang);
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.currentLanguage = e.target.dataset.lang;
                console.log('✅ Language changed to:', this.currentLanguage);
                this.loadChallenges();
            });
        });

        // Load initial challenges
        this.loadChallenges();

        // Update UI
        this.updateStatsDisplay();
    },

    // =========================================
    // LOAD CHALLENGES
    // =========================================
    async loadChallenges() {
        try {
            const baseUrl = window.API_BASE_URL || 'http://localhost:3000';
            const response = await fetch(`${baseUrl}/api/challenges/${this.currentLanguage}`);
            const data = await response.json();

            if (data.success) {
                this.challenges = data.challenges;

                // Also fetch user progress from DB if available
                const user = JSON.parse(localStorage.getItem('user_data') || '{}');
                if (user.id) {
                    const progResp = await fetch(`${baseUrl}/api/user/progress/${user.id}`);
                    const progData = await progResp.json();
                    if (progData.success) {
                        this.userCoins = progData.coins;
                        this.problemsSolved = progData.solved;
                        this.solvedChallenges = new Set(progData.challenges);
                        this.updateStatsDisplay();
                    }
                }
            }
        } catch (error) {
            console.error('Error fetching challenges:', error);
            const container = document.getElementById('challenges-grid');
            if (container) {
                container.innerHTML = `
                    <div class="empty-state" style="border: 1px solid #ef4444; background: rgba(239, 68, 68, 0.1); padding: 2rem; border-radius: 8px;">
                        <h3 style="color: #ef4444; margin-bottom: 0.5rem;">⚠️ Connection Error</h3>
                        <p style="color: #fca5a5;">Could not reach the server.</p>
                        <div style="background: #1e1e1e; padding: 1rem; border-radius: 4px; margin: 1rem 0; text-align: left; font-family: monospace; font-size: 0.9rem;">
                            <div style="margin-bottom: 0.5rem;"><strong>Target:</strong> ${baseUrl}/api/challenges/${this.currentLanguage}</div>
                            <div><strong>Error:</strong> ${error.message}</div>
                        </div>
                        <p style="font-size: 0.9rem; color: #cbd5e1;">
                            1. Ensure Backend is running (<code>npm start</code> in backend folder)<br>
                            2. Check Console (F12) for CORS or Network errors
                        </p>
                        <button onclick="ChallengeEngine.loadChallenges()" style="margin-top: 1rem; padding: 0.5rem 1rem; background: #ef4444; color: white; border: none; border-radius: 4px; cursor: pointer;">
                            ↻ Retry Connection
                        </button>
                    </div>
                `;
            }
            return; // Stop here, don't render empty state
        }
        this.renderChallenges();
    },

    renderChallenges() {
        const container = document.getElementById('challenges-grid');
        if (!container) return;

        container.innerHTML = '';

        if (this.challenges.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <h3>No challenges available for this language yet</h3>
                    <p>Try Python or JavaScript for a competitive experience!</p>
                </div>
            `;
            return;
        }

        this.challenges.forEach(challenge => {
            const isSolved = this.solvedChallenges.has(challenge.id);
            const card = document.createElement('div');
            card.className = `challenge-card ${isSolved ? 'solved' : ''}`;

            const attempts = challenge.totalAttempts || 0;
            const success = challenge.successfulSolves || 0;
            const passRate = attempts > 0 ? Math.round((success / attempts) * 100) : 0;

            card.innerHTML = `
                ${isSolved ? '<div class="solved-badge">✓ Solved</div>' : ''}
                <div class="challenge-card-header">
                    <h3>${challenge.title}</h3>
                    <span class="difficulty-badge ${challenge.difficulty}">${challenge.difficulty}</span>
                </div>
                <p class="challenge-card-desc">${challenge.description.split('\n')[0]}</p>
                <div class="challenge-card-stats">
                    <div class="stat-item" title="Global Attempts">
                        <span>Attempts:</span>
                        <strong>${attempts}</strong>
                    </div>
                    <div class="stat-item" title="Pass Rate">
                        <span>Pass Rate:</span>
                        <strong>${passRate}%</strong>
                    </div>
                </div>
                <div class="challenge-card-footer">
                    <span class="category-tag">${challenge.category || 'General'}</span>
                    <span class="coins-reward ${isSolved ? 'earned' : ''}">
                        🪙 ${isSolved ? 'Earned' : '+' + challenge.coins}
                    </span>
                </div>
            `;

            card.onclick = () => this.openChallenge(challenge);
            container.appendChild(card);
        });
    },

    // =========================================
    // OPEN CHALLENGE MODAL
    // =========================================
    openChallenge(challenge) {
        this.currentChallenge = challenge;
        this.starterCode = challenge.starterCode;

        // Populate modal
        document.getElementById('modal-title').textContent = challenge.title;
        document.getElementById('modal-difficulty').textContent = challenge.difficulty;
        document.getElementById('modal-difficulty').className = `difficulty-badge ${challenge.difficulty}`;
        document.getElementById('modal-coins').textContent = challenge.coins;

        // Format description with markdown
        const descHtml = challenge.description
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/`(.*?)`/g, '<code>$1</code>')
            .replace(/\n/g, '<br>');
        document.getElementById('modal-description').innerHTML = `<div class="md-content">${descHtml}</div>`;

        const testCount = challenge.testCaseCount || 4;
        document.getElementById('modal-test-count').textContent = testCount;

        // Load saved code or starter code
        const savedCode = localStorage.getItem(`challenge_submission_${challenge.id}_${this.currentLanguage}`);
        document.getElementById('challenge-code-editor').value = savedCode || challenge.starterCode;

        // Hide results
        document.getElementById('challenge-results').style.display = 'none';

        // Show modal
        document.getElementById('challenge-modal').classList.add('active');

        const editor = document.getElementById('challenge-code-editor');
        editor.oninput = () => {
            localStorage.setItem(`challenge_submission_${challenge.id}_${this.currentLanguage}`, editor.value);
        };
    },

    closeModal() {
        document.getElementById('challenge-modal').classList.remove('active');
        this.currentChallenge = null;
    },

    resetCode() {
        if (confirm('Reset code to starter template? Your changes will be lost.')) {
            document.getElementById('challenge-code-editor').value = this.starterCode;
            localStorage.removeItem(`challenge_submission_${this.currentChallenge.id}_${this.currentLanguage}`);
        }
    },

    // =========================================
    // SUBMIT SOLUTION (Unified Backend)
    // =========================================
    async submitSolution() {
        if (!this.currentChallenge) return;

        const code = document.getElementById('challenge-code-editor').value.trim();
        if (!code) {
            this.showError('Please write some code before submitting!');
            return;
        }

        const btn = document.getElementById('run-challenge-btn');
        btn.disabled = true;
        btn.innerHTML = '<span class="spinner"></span> Running on Engine...';

        const resultsDiv = document.getElementById('challenge-results');
        resultsDiv.style.display = 'block';
        resultsDiv.innerHTML = '<div class="loading">🚀 Sending code to execution engine...</div>';

        const user = JSON.parse(localStorage.getItem('user_data') || '{"id": "guest", "name": "Anonymous"}');

        console.log('🔍 Frontend DEBUG: Submitting with language:', this.currentLanguage);

        try {
            const baseUrl = window.API_BASE_URL || 'http://localhost:3000';
            const response = await fetch(`${baseUrl}/api/submit`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    challengeId: this.currentChallenge.id,
                    code: code,
                    language: this.currentLanguage,
                    userId: user.id || 'guest',
                    username: user.username || user.name || 'Anonymous'
                })
            });

            const data = await response.json();

            if (data.success) {
                this.displayResults(data);

                if (data.allPassed) {
                    if (data.isFirstSolve) {
                        this.userCoins += data.coinsAwarded;
                        this.solvedChallenges.add(this.currentChallenge.id);
                        this.updateStatsDisplay();
                        this.showSuccess(`🎉 Correct! +${data.coinsAwarded} coins earned!`);
                        // Refresh challenges to update cards/stats
                        setTimeout(() => this.loadChallenges(), 2000);
                    } else {
                        this.showSuccess(`✅ Correct! (Already solved)`);
                    }
                }
            } else {
                throw new Error(data.message || 'Execution failed');
            }

        } catch (error) {
            console.error('Submission error:', error);
            this.showError('Engine Error: ' + error.message);
        } finally {
            btn.disabled = false;
            btn.innerHTML = '<svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg> Run Code';
        }
    },

    // ================= ========================
    // DISPLAY RESULTS
    // =========================================
    displayResults(data) {
        const resultsDiv = document.getElementById('challenge-results');
        const results = data.results || [];

        let html = `
            <div class="result-summary ${data.allPassed ? 'success' : 'partial'}">
                <h4>${data.allPassed ? '🏆 Challenge Conquered!' : '🚨 Tests Pending'}</h4>
                <p>${data.message}</p>
                <div class="test-score">${data.passedCount} / ${data.totalCount} tests passed</div>
            </div>
        `;

        html += '<div class="test-results">';
        results.forEach((result, index) => {
            const status = result.passed ? '✅' : '❌';
            const className = result.passed ? 'test-case success' : 'test-case failed';

            html += `
                <div class="${className}">
                    <div class="test-case-header">
                        <span>${status} Test Case ${index + 1}</span>
                        ${!result.passed ? '<button class="toggle-details" onclick="this.parentElement.parentElement.classList.toggle(\'expanded\')">Show Details</button>' : ''}
                    </div>
                    ${!result.passed ? `
                        <div class="test-case-details">
                            <div><strong>Input:</strong><pre>${result.input || '(empty)'}</pre></div>
                            <div><strong>Expected:</strong><pre>${result.expectedOutput}</pre></div>
                            <div><strong>Actual:</strong><pre>${result.actualOutput || '(no output)'}</pre></div>
                            ${result.error ? `<div class="error-msg"><strong>System Message:</strong> ${result.error}</div>` : ''}
                        </div>
                    ` : ''}
                </div>
            `;
        });
        html += '</div>';

        resultsDiv.innerHTML = html;
        resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'end' });
    },

    showError(message) {
        const resultsDiv = document.getElementById('challenge-results');
        resultsDiv.style.display = 'block';
        resultsDiv.innerHTML = `<div class="result-summary error"><p>❌ ${message}</p></div>`;
    },

    showSuccess(message) {
        const resultsDiv = document.getElementById('challenge-results');
        const currentHTML = resultsDiv.innerHTML;
        resultsDiv.innerHTML = `<div class="success-banner">${message}</div>` + currentHTML;
    },

    updateStatsDisplay() {
        const coinsEl = document.getElementById('user-coins');
        const solvedEl = document.getElementById('problems-solved');

        if (coinsEl) coinsEl.textContent = this.userCoins;
        if (solvedEl) solvedEl.textContent = this.solvedChallenges.size;
    },

    // =========================================
    // PROGRESS PERSISTENCE
    // =========================================
    saveProgress() {
        localStorage.setItem('challenge_coins', this.userCoins);
        localStorage.setItem('challenge_solved', JSON.stringify([...this.solvedChallenges]));
    },

    loadProgress() {
        this.userCoins = parseInt(localStorage.getItem('challenge_coins') || '0');
        const solved = JSON.parse(localStorage.getItem('challenge_solved') || '[]');
        this.solvedChallenges = new Set(solved);
    }
};

const ChallengeUI = {
    closeModal: () => ChallengeEngine.closeModal(),
    resetCode: () => ChallengeEngine.resetCode(),
    submitSolution: () => ChallengeEngine.submitSolution()
};

document.addEventListener('DOMContentLoaded', () => {
    ChallengeEngine.init();
});

window.addEventListener('click', (event) => {
    const modal = document.getElementById('challenge-modal');
    if (event.target === modal) {
        ChallengeEngine.closeModal();
    }
});

window.ChallengeEngine = ChallengeEngine;
window.ChallengeUI = ChallengeUI;
