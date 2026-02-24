/* =========================================
   MENTORIX DASHBOARD - REAL-TIME STATS
   Professional Dashboard UI with Live Updates
   Frontend Only - No Backend Changes
   ========================================= */

const DashboardUI = {
    stats: {
        todaySolved: 0,
        todayCoins: 0,
        todayAccuracy: 0,
        totalSolved: 0,
        totalAttempts: 0,
        streak: 0,
        aiHints: 0,
        aiAnalysis: 0,
        aiFixed: 0,
        lastActivity: null
    },

    init() {
        console.log('📊 Dashboard initializing...');
        this.loadStats();
        this.renderStats();
        this.renderHeatmap();
        this.startRealTimeUpdates();
        this.renderLiveActivity();
        this.renderRecommendedProblem();
    },

    // =========================================
    // LOAD STATS FROM LOCALSTORAGE
    // =========================================
    loadStats() {
        // Load user stats from localStorage
        const coins = localStorage.getItem('mentorix_coins') || 0;
        const solved = localStorage.getItem('mentorix_solved') || 0;
        const attempts = localStorage.getItem('mentorix_attempts') || '{}';

        this.stats.totalCoins = parseInt(coins);
        this.stats.totalSolved = parseInt(solved);

        // Calculate today's stats
        const today = new Date().toDateString();
        const todayStats = JSON.parse(localStorage.getItem(`mentorix_today_${today}`) || '{}');

        this.stats.todaySolved = todayStats.solved || 0;
        this.stats.todayCoins = todayStats.coins || 0;
        this.stats.todayAccuracy = todayStats.accuracy || 0;

        // AI stats
        const aiStats = JSON.parse(localStorage.getItem('mentorix_ai_stats') || '{}');
        this.stats.aiHints = aiStats.hints || 0;
        this.stats.aiAnalysis = aiStats.analysis || 0;
        this.stats.aiFixed = aiStats.fixed || 0;

        // Streak
        this.stats.streak = parseInt(localStorage.getItem('mentorix_streak') || 0);

        console.log('📈 Stats loaded:', this.stats);
    },

    // =========================================
    // RENDER STATS TO UI
    // =========================================
    renderStats() {
        // Today's stats
        document.getElementById('today-solved').textContent = this.stats.todaySolved;
        document.getElementById('today-coins').textContent = this.stats.todayCoins;
        document.getElementById('today-accuracy').textContent = this.stats.todayAccuracy + '%';

        // Progress bar (out of 10 problems per day goal)
        const progress = Math.min((this.stats.todaySolved / 10) * 100, 100);
        document.getElementById('today-progress-bar').style.width = progress + '%';

        // AI stats
        document.getElementById('ai-hints').textContent = this.stats.aiHints;
        document.getElementById('ai-analysis').textContent = this.stats.aiAnalysis;
        document.getElementById('ai-errors').textContent = this.stats.aiFixed;

        // Update coin display in navbar
        const coinDisplay = document.getElementById('coin-count');
        if (coinDisplay) {
            coinDisplay.textContent = this.stats.totalCoins;
        }
    },

    // =========================================
    // ACTIVITY HEATMAP (Last 7 Days)
    // =========================================
    renderHeatmap() {
        const container = document.getElementById('heatmap-grid');
        if (!container) return;

        const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        let html = '';

        // Get last 7 days activity
        const today = new Date();
        const activityData = [];

        for (let i = 6; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dateStr = date.toDateString();
            const dayStats = JSON.parse(localStorage.getItem(`mentorix_today_${dateStr}`) || '{}');

            const solved = dayStats.solved || 0;
            const intensity = Math.min(solved / 5, 1); // Max 5 problems = full color

            activityData.push({
                day: days[date.getDay()],
                solved: solved,
                intensity: intensity
            });
        }

        // Render heatmap cells
        html = activityData.map((data, index) => `
            <div class="heatmap-cell" 
                 style="opacity: ${0.2 + (data.intensity * 0.8)}"
                 title="${data.day}: ${data.solved} solved">
                <div class="heatmap-day">${data.day}</div>
                <div class="heatmap-count">${data.solved}</div>
            </div>
        `).join('');

        container.innerHTML = html;
    },

    // =========================================
    // RECOMMENDED PROBLEM
    // =========================================
    renderRecommendedProblem() {
        const container = document.getElementById('recommended-problem');
        if (!container) return;

        // Simple recommendation logic: find next unsolved problem
        const attempted = JSON.parse(localStorage.getItem('mentorix_attempts') || '{}');

        // Sample problems (you can expand this)
        const problems = [
            { id: 'two-sum', title: 'Two Sum', difficulty: 'Easy', coins: 10 },
            { id: 'reverse-string', title: 'Reverse String', difficulty: 'Easy', coins: 15 },
            { id: 'palindrome', title: 'Valid Palindrome', difficulty: 'Medium', coins: 20 },
            { id: 'fizzbuzz', title: 'FizzBuzz', difficulty: 'Easy', coins: 10 }
        ];

        // Find first unsolved or least attempted
        let recommended = problems[0];
        for (const prob of problems) {
            if (!attempted[prob.id] || attempted[prob.id] === 0) {
                recommended = prob;
                break;
            }
        }

        container.innerHTML = `
            <div class="rec-icon">🎯</div>
            <h3>Recommended for You</h3>
            <div class="rec-problem-title">${recommended.title}</div>
            <div class="rec-meta">
                <span class="rec-difficulty ${recommended.difficulty.toLowerCase()}">${recommended.difficulty}</span>
                <span class="rec-coins">🪙 ${recommended.coins}</span>
            </div>
            <a href="practice.html" class="rec-cta-btn">Start Problem →</a>
        `;
    },

    // =========================================
    // LIVE ACTIVITY FEED
    // =========================================
    renderLiveActivity() {
        const container = document.getElementById('live-activity-list');
        if (!container) return;

        // Generate mock live activity
        const activities = [
            { user: 'Sarah_K', action: 'solved', problem: 'Two Sum', time: '2m ago', icon: '✅' },
            { user: 'Dev_Master', action: 'earned', amount: '50 coins', time: '5m ago', icon: '🪙' },
            { user: 'CodeNinja', action: 'solved', problem: 'FizzBuzz', time: '8m ago', icon: '✅' },
            { user: 'Alice_92', action: 'started', problem: 'Palindrome Check', time: '12m ago', icon: '🚀' },
            { user: 'John_Dev', action: 'solved', problem: 'Reverse String', time: '15m ago', icon: '✅' }
        ];

        const html = activities.map(activity => `
            <div class="activity-item">
                <div class="activity-icon">${activity.icon}</div>
                <div class="activity-content">
                    <div class="activity-text">
                        <strong>${activity.user}</strong> ${activity.action} ${activity.problem || activity.amount}
                    </div>
                    <div class="activity-time">${activity.time}</div>
                </div>
            </div>
        `).join('');

        container.innerHTML = html;

        // Animate entrance
        setTimeout(() => {
            const items = container.querySelectorAll('.activity-item');
            items.forEach((item, index) => {
                item.style.animationDelay = `${index * 0.1}s`;
                item.classList.add('animate-in');
            });
        }, 100);
    },

    // =========================================
    // REAL-TIME UPDATES
    // =========================================
    startRealTimeUpdates() {
        // Update global stats every 3 seconds
        this.updateGlobalStats();
        setInterval(() => this.updateGlobalStats(), 3000);

        // Update live activity every 10 seconds
        setInterval(() => this.updateLiveActivity(), 10000);
    },

    updateGlobalStats() {
        // Simulate live platform stats (in real app, this would be from backend)
        const activeCoders = 127 + Math.floor(Math.random() * 20);
        const problemsSolved = 2847 + Math.floor(Math.random() * 10);
        const aiReviews = 1523 + Math.floor(Math.random() * 5);

        // Animate stat changes
        this.animateCount('global-active', activeCoders);
        this.animateCount('global-solved', problemsSolved);
        this.animateCount('global-reviews', aiReviews);
    },

    animateCount(elementId, targetValue) {
        const element = document.getElementById(elementId);
        if (!element) return;

        const currentValue = parseInt(element.textContent) || 0;
        const difference = targetValue - currentValue;
        const steps = 10;
        const stepValue = difference / steps;
        let current = currentValue;
        let step = 0;

        const interval = setInterval(() => {
            step++;
            current += stepValue;
            element.textContent = Math.round(current);

            if (step >= steps) {
                element.textContent = targetValue;
                clearInterval(interval);
            }
        }, 50);
    },

    updateLiveActivity() {
        // Add new activity to the top
        const container = document.getElementById('live-activity-list');
        if (!container) return;

        const users = ['Maya_C', 'Tom_H', 'Lisa_W', 'Mike_D', 'Emma_K'];
        const problems = ['Binary Search', 'Linked List', 'Hash Map', 'Tree Traversal'];
        const randomUser = users[Math.floor(Math.random() * users.length)];
        const randomProblem = problems[Math.floor(Math.random() * problems.length)];

        const newActivity = document.createElement('div');
        newActivity.className = 'activity-item new-activity';
        newActivity.innerHTML = `
            <div class="activity-icon">✅</div>
            <div class="activity-content">
                <div class="activity-text">
                    <strong>${randomUser}</strong> solved ${randomProblem}
                </div>
                <div class="activity-time">Just now</div>
            </div>
        `;

        container.insertBefore(newActivity, container.firstChild);

        // Remove old activities (keep only 5)
        while (container.children.length > 5) {
            container.removeChild(container.lastChild);
        }

        // Fade in new activity
        setTimeout(() => newActivity.classList.add('animate-in'), 10);
    },

    // =========================================
    // HELPER: Update Stats (Called from Other Pages)
    // =========================================
    updateStat(statName, value) {
        const today = new Date().toDateString();
        const todayStats = JSON.parse(localStorage.getItem(`mentorix_today_${today}`) || '{}');

        switch (statName) {
            case 'solved':
                todayStats.solved = (todayStats.solved || 0) + 1;
                this.stats.todaySolved = todayStats.solved;
                break;
            case 'coins':
                todayStats.coins = (todayStats.coins || 0) + value;
                this.stats.todayCoins = todayStats.coins;
                break;
            case 'ai_hint':
                const aiStats = JSON.parse(localStorage.getItem('mentorix_ai_stats') || '{}');
                aiStats.hints = (aiStats.hints || 0) + 1;
                localStorage.setItem('mentorix_ai_stats', JSON.stringify(aiStats));
                this.stats.aiHints = aiStats.hints;
                break;
        }

        localStorage.setItem(`mentorix_today_${today}`, JSON.stringify(todayStats));
        this.renderStats();
    }
};

// =========================================
// AUTO-INIT ON PAGE LOAD
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    DashboardUI.init();
});

// Export for global access
window.DashboardUI = DashboardUI;
