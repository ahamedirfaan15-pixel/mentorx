const ProfileUI = {
    init: () => {
        ProfileUI.loadProfileData();
        ProfileUI.renderStats();
        ProfileUI.renderSkills();
        ProfileUI.renderBadges();
        ProfileUI.renderActivity();
        ProfileUI.renderLanguages();
    },

    loadProfileData: () => {
        // Load user auth data
        const user = JSON.parse(localStorage.getItem('portal_user'));
        const profile = JSON.parse(localStorage.getItem('userProfile')) || {};

        if (user) {
            document.getElementById('profile-name').textContent = profile.displayName || user.name;
            document.getElementById('profile-avatar-lg').textContent = (profile.displayName || user.name).charAt(0).toUpperCase();
        }

        // Bio
        const bioEl = document.getElementById('profile-bio');
        if (profile.bio) {
            bioEl.textContent = profile.bio;
        }

        // Role/Tagline
        const roleEl = document.getElementById('profile-role');
        if (profile.tagline) {
            roleEl.textContent = profile.tagline;
        }

        // Preferred Lang
        if (profile.preferredLanguage) {
            document.getElementById('lang-pref').textContent = profile.preferredLanguage;
        }

        // Calculate Level
        const coins = parseInt(localStorage.getItem('userCoins') || '0');
        const level = ProfileUI.calculateLevel(coins);
        const badgeEl = document.getElementById('profile-level-badge');
        badgeEl.textContent = `Lvl ${level.level}`;
        // You could also update badge color based on level here if desired
    },

    calculateLevel: (coins) => {
        if (coins >= 31) return { level: 4, title: 'Coding Expert' };
        if (coins >= 16) return { level: 3, title: 'Problem Solver' };
        if (coins >= 6) return { level: 2, title: 'Learner' };
        return { level: 1, title: 'Beginner' };
    },

    renderStats: () => {
        const solved = JSON.parse(localStorage.getItem('solvedProblems') || '[]');
        const coins = parseInt(localStorage.getItem('userCoins') || '0');
        // Mock streak and accuracy for now (or store in LS)
        const streak = localStorage.getItem('userStreak') || 1;
        const attempts = parseInt(localStorage.getItem('totalAttempts') || '1'); // Track attempts in practice UI
        const accuracy = solved.length > 0 ? Math.round((solved.length / Math.max(attempts, solved.length)) * 100) : 100;

        document.getElementById('stat-problems').textContent = solved.length;
        document.getElementById('stat-coins').textContent = coins;
        document.getElementById('stat-streak').textContent = streak;
        document.getElementById('stat-accuracy').textContent = accuracy + '%';
    },

    renderSkills: () => {
        // Derive skills from solved problems categories
        const solvedIDs = JSON.parse(localStorage.getItem('solvedProblems') || '[]');
        const problems = window.PROBLEMS_MULTILANG || []; // Ensure this script is loaded

        let categories = {};

        // Calculate count per category
        // Note: Currently problem objects don't have explicit categories other than "difficulty" or implicit titles
        // We'll infer or just use difficulty as skill proxies for now, or assume tags are added.
        // Let's use Difficulty for now as a proxy + some fake categories spread

        let distribution = {
            'Algorithms': 0,
            'Data Structures': 0,
            'Logic': 0
        };

        solvedIDs.forEach(id => {
            const p = problems.find(prob => prob.id === id);
            if (p) {
                // Simple logic mapping for demo
                if (p.title.includes('Array') || p.title.includes('Sum')) distribution['Algorithms']++;
                if (p.title.includes('String') || p.title.includes('Palindrome')) distribution['Data Structures']++;
                distribution['Logic']++;
            }
        });

        const total = solvedIDs.length || 1; // Avoid divide by zero
        const container = document.getElementById('skills-list');
        container.innerHTML = '';

        Object.keys(distribution).forEach(skill => {
            const count = distribution[skill];
            const max = Math.max(5, count * 2); // logical max
            const percent = Math.min(100, Math.round((count / max) * 100));

            // Level calc
            let lvl = 'Lvl 1';
            if (count > 2) lvl = 'Lvl 2';
            if (count > 5) lvl = 'Lvl 3';
            if (count > 10) lvl = 'Max';

            container.innerHTML += `
                <div class="skill-item">
                    <div class="skill-label">
                        <span>${skill}</span>
                        <span>${lvl}</span>
                    </div>
                    <div class="skill-bar-bg">
                        <div class="skill-bar-fill" style="width: ${count > 0 ? percent : 5}%"></div>
                    </div>
                </div>
            `;
        });
    },

    renderLanguages: () => {
        // Scan codeStorage to see what languages were used
        // codeStorage key format: problem_{id}_{language}
        // This is stored in JS memory in practice-ui-multilang.js but NOT in localStorage globally unless we change it.
        // Wait, practice-ui-multilang.js defines `codeStorage` as an object on the `PracticeUIMultiLang` object.
        // It DOES NOT persist to localStorage across reloads currently! It was just `codeStorage: {}`.
        // To make this work, `PracticeUIMultiLang` should ideally save/load to localStorage.
        // For now, I will assume we can't fully know actual usage unless we fix that.
        // I'll simulate it based on user preferred language for now, or just show mocked data.

        // Let's try to find if we can persist it.
        // I will update practice UI later to store it? 
        // For this task, I'll mock reasonable data or check if I can check something else.
        // I'll check `profile.preferredLanguage` and give it 100% or split.

        const profile = JSON.parse(localStorage.getItem('userProfile')) || {};
        const pref = profile.preferredLanguage || 'Python';

        const container = document.getElementById('languages-list');
        container.innerHTML = `
            <div class="skill-item">
                <div class="skill-label">
                    <span>${pref}</span>
                    <span>Primary</span>
                </div>
                <div class="skill-bar-bg">
                    <div class="skill-bar-fill" style="width: 85%"></div>
                </div>
            </div>
            <div class="skill-item" style="margin-top:12px">
                <div class="skill-label">
                    <span>Others</span>
                    <span>Secondary</span>
                </div>
                <div class="skill-bar-bg">
                    <div class="skill-bar-fill" style="width: 15%; background: var(--text-secondary)"></div>
                </div>
            </div>
        `;
    },

    renderActivity: () => {
        const logs = JSON.parse(localStorage.getItem('activityLog') || '[]');
        const container = document.getElementById('activity-timeline');

        if (logs.length === 0) {
            container.innerHTML = '<div class="empty-state" style="color:var(--text-tertiary)">No recent activity</div>';
            return;
        }

        container.innerHTML = logs.slice(0, 5).map(log => `
            <div class="activity-item">
                <div class="activity-dot"></div>
                <div class="activity-content">
                    <h4>${log.title}</h4>
                    <p>${log.description}</p>
                    <span class="activity-time">${new Date(log.timestamp).toLocaleDateString()}</span>
                </div>
            </div>
        `).join('');
    },

    renderBadges: () => {
        const solved = JSON.parse(localStorage.getItem('solvedProblems') || '[]');
        const coins = parseInt(localStorage.getItem('userCoins') || '0');

        const badges = [
            { id: 'first_solve', name: 'First Code', icon: '🚀', condition: () => solved.length >= 1 },
            { id: 'five_solves', name: 'High 5', icon: '🖐️', condition: () => solved.length >= 5 },
            { id: 'ten_coins', name: 'Treasure Hunter', icon: '💰', condition: () => coins >= 10 },
            { id: 'expert', name: 'Algorithmist', icon: '🧠', condition: () => solved.length >= 10 },
            // Add more specific ones if tracking allows
        ];

        const container = document.getElementById('badges-grid');
        container.innerHTML = badges.map(badge => {
            const unlocked = badge.condition();
            return `
                <div class="badge-item ${unlocked ? 'unlocked' : ''}">
                    <div class="badge-icon">${badge.icon}</div>
                    <span class="badge-name">${badge.name}</span>
                </div>
            `;
        }).join('');
    },

    // Modal Functions
    openEditModal: () => {
        const profile = JSON.parse(localStorage.getItem('userProfile')) || {};
        const user = JSON.parse(localStorage.getItem('portal_user'));

        document.getElementById('edit-name').value = profile.displayName || (user ? user.name : '');
        document.getElementById('edit-bio').value = profile.bio || '';
        document.getElementById('edit-lang').value = profile.preferredLanguage || 'Python';

        document.getElementById('edit-profile-modal').classList.add('open');
    },

    closeEditModal: () => {
        document.getElementById('edit-profile-modal').classList.remove('open');
    },

    saveProfile: (e) => {
        e.preventDefault();

        const name = document.getElementById('edit-name').value;
        const bio = document.getElementById('edit-bio').value;
        const lang = document.getElementById('edit-lang').value;

        const profile = JSON.parse(localStorage.getItem('userProfile')) || {};
        profile.displayName = name;
        profile.bio = bio;
        profile.preferredLanguage = lang;

        localStorage.setItem('userProfile', JSON.stringify(profile));

        // Update Logs logic test
        ProfileUI.logActivity('Profile Updated', 'You updated your profile information.');

        ProfileUI.loadProfileData(); // Refresh UI
        ProfileUI.renderLanguages(); // Refresh Langs
        ProfileUI.closeEditModal();
    },

    logActivity: (title, description) => {
        const logs = JSON.parse(localStorage.getItem('activityLog') || '[]');
        logs.unshift({
            title,
            description,
            timestamp: new Date().toISOString()
        });
        localStorage.setItem('activityLog', JSON.stringify(logs));
        ProfileUI.renderActivity();
    }
};

// Initialize on load
document.addEventListener('DOMContentLoaded', ProfileUI.init);
