/* =========================================
   MENTORIX - PAGE ENHANCEMENTS
   Leaderboard, Profile, Challenges, Academy
   Frontend Only - No Backend Changes
   ========================================= */

// =========================================
// LEADERBOARD ENHANCEMENTS
// =========================================
const LeaderboardUI = {
    init() {
        console.log('🏆 Leaderboard initializing...');
        this.generateMockLeaderboard();
        this.highlightCurrentUser();
        this.addAnimations();
        this.updateStats();
    },

    generateMockLeaderboard() {
        // Generate mock leaderboard data (in real app, from backend)
        const users = [
            { name: 'CodeMaster2024', solved: 245, coins: 3240, streak: 47 },
            { name: 'AlgoQueen', solved: 238, coins: 3180, streak: 42 },
            { name: 'DevNinja', solved: 231, coins: 3050, streak: 39 },
            { name: 'PyThonPro', solved: 224, coins: 2940, streak: 35 },
            { name: 'JavaGenius', solved: 218, coins: 2850, streak: 31 }
        ];

        // Add current user
        const currentUserName = localStorage.getItem('mentorix_username') || 'You';
        const currentUserSolved = parseInt(localStorage.getItem('mentorix_solved') || 15);
        const currentUserCoins = parseInt(localStorage.getItem('mentorix_coins') || 240);

        users.push({
            name: currentUserName,
            solved: currentUserSolved,
            coins: currentUserCoins,
            streak: 5,
            isCurrentUser: true
        });

        // Sort by solved problems
        users.sort((a, b) => b.solved - a.solved);

        // Render table (if table exists in HTML)
        const tableBody = document.getElementById('leaderboard-tbody');
        if (tableBody) {
            tableBody.innerHTML = users.map((user, index) => `
                <tr class="leaderboard-row ${user.isCurrentUser ? 'current-user' : ''}">
                    <td>
                        <span class="rank-badge">${index + 1}</span>
                    </td>
                    <td>
                        <strong>${user.name}</strong>
                        ${user.isCurrentUser ? '<span class="badge-you">YOU</span>' : ''}
                    </td>
                    <td>${user.solved}</td>
                    <td>🪙 ${user.coins}</td>
                    <td>🔥 ${user.streak}</td>
                </tr>
            `).join('');
        }
    },

    highlightCurrentUser() {
        const currentRows = document.querySelectorAll('.current-user');
        currentRows.forEach(row => {
            row.style.animation = 'pulse 2s ease-in-out infinite';
        });
    },

    addAnimations() {
        const rows = document.querySelectorAll('.leaderboard-row');
        rows.forEach((row, index) => {
            row.style.animationDelay = `${index * 0.1}s`;
            row.classList.add('slide-up');
        });
    },

    updateStats() {
        // Update leaderboard stats
        document.getElementById('lb-total-users')?.textContent = '2,847';
        document.getElementById('lb-total-solved')?.textContent = '47,293';
        document.getElementById('lb-avg-score')?.textContent = '16.6';
    }
};

// =========================================
// PROFILE ENHANCEMENTS
// =========================================
const ProfileUI = {
    init() {
        console.log('👤 Profile initializing...');
        this.loadUserData();
        this.renderStats();
        this.renderAchievements();
        this.animateSkillBars();
    },

    loadUserData() {
        const username = localStorage.getItem('mentorix_username') || 'Student';
        const email = localStorage.getItem('mentorix_email') || 'student@mentorix.com';
        const joinDate = localStorage.getItem('mentorix_join_date') || '2024';

        document.getElementById('profile-username')?.textContent = username;
        document.getElementById('profile-email')?.textContent = email;
        document.getElementById('profile-join-date')?.textContent = `Joined ${joinDate}`;

        // Avatar
        const avatar = document.getElementById('profile-avatar');
        if (avatar) {
            avatar.textContent = username.charAt(0).toUpperCase();
        }
    },

    renderStats() {
        const stats = {
            totalProblems: parseInt(localStorage.getItem('mentorix_solved') || 0),
            totalCoins: parseInt(localStorage.getItem('mentorix_coins') || 0),
            streak: parseInt(localStorage.getItem('mentorix_streak') || 0),
            rank: this.calculateRank()
        };

        document.getElementById('stat-problems')?.textContent = stats.totalProblems;
        document.getElementById('stat-coins')?.textContent = stats.totalCoins;
        document.getElementById('stat-streak')?.textContent = stats.streak;
        document.getElementById('stat-rank')?.textContent = stats.rank;
    },

    calculateRank() {
        const solved = parseInt(localStorage.getItem('mentorix_solved') || 0);
        if (solved >= 100) return 'Master';
        if (solved >= 50) return 'Expert';
        if (solved >= 20) return 'Advanced';
        if (solved >= 5) return 'Intermediate';
        return 'Beginner';
    },

    renderAchievements() {
        const achievements = [
            { icon: '🎯', name: 'First Problem', earned: true },
            { icon: '🔥', name: '7 Day Streak', earned: true },
            { icon: '💯', name: '100 Problems', earned: false },
            { icon: '⚡', name: 'Speed Demon', earned: true },
            { icon: '🏆', name: 'Top 10', earned: false },
            { icon: '🧠', name: 'AI Master', earned: true },
            { icon: '💎', name: '1000 Coins', earned: false },
            { icon: '🎓', name: 'Graduate', earned: false }
        ];

        const container = document.getElementById('achievements-container');
        if (container) {
            container.innerHTML = achievements.map(ach => `
                <div class="achievement-badge ${ach.earned ? '' : 'locked'}">
                    <span class="achievement-icon">${ach.icon}</span>
                    <div class="achievement-name">${ach.name}</div>
                </div>
            `).join('');
        }
    },

    animateSkillBars() {
        setTimeout(() => {
            document.querySelectorAll('.skill-chart-fill').forEach(bar => {
                const width = bar.getAttribute('data-width') || '0%';
                bar.style.width = width;
            });
        }, 300);
    }
};

// =========================================
// CHALLENGES ENHANCEMENTS
// =========================================
const ChallengesUI = {
    init() {
        console.log('⚡ Challenges initializing...');
        this.renderChallenges();
        this.startTimers();
        this.updateProgress();
    },

    renderChallenges() {
        const challenges = [
            {
                title: 'Weekly Sprint',
                description: 'Solve 10 problems this week',
                progress: 6,
                total: 10,
                timeLeft: '2d 14h',
                reward: 100,
                difficulty: 'Medium'
            },
            {
                title: 'Speed Challenge',
                description: 'Solve 3 problems in under 30 minutes',
                progress: 1,
                total: 3,
                timeLeft: '5h 23m',
                reward: 50,
                difficulty: 'Hard'
            },
            {
                title: 'Explorer',
                description: 'Try all 3 programming languages',
                progress: 2,
                total: 3,
                timeLeft: '6d 12h',
                reward: 75,
                difficulty: 'Easy'
            }
        ];

        const container = document.getElementById('challenges-grid');
        if (container) {
            container.innerHTML = challenges.map(ch => `
                <div class="challenge-card fade-in">
                    <div class="challenge-header">
                        <h3>${ch.title}</h3>
                        <span class="challenge-difficulty ${ch.difficulty.toLowerCase()}">${ch.difficulty}</span>
                    </div>
                    <p class="challenge-description">${ch.description}</p>
                    <div class="challenge-progress-section">
                        <div class="progress-text">${ch.progress}/${ch.total} Complete</div>
                        <div class="progress-bar-container">
                            <div class="progress-bar" style="width: ${(ch.progress / ch.total) * 100}%"></div>
                        </div>
                    </div>
                    <div class="challenge-footer">
                        <div class="challenge-timer">⏰ ${ch.timeLeft}</div>
                        <div class="challenge-reward">🪙 ${ch.reward}</div>
                    </div>
                </div>
            `).join('');
        }
    },

    startTimers() {
        // Animate timer pulsing
        setInterval(() => {
            document.querySelectorAll('.challenge-timer').forEach(timer => {
                timer.style.animation = 'none';
                setTimeout(() => timer.style.animation = 'timerPulse 1s ease-in-out infinite', 10);
            });
        }, 5000);
    },

    updateProgress() {
        // Update challenge progress from localStorage
        const todayStats = JSON.parse(localStorage.getItem(`mentorix_today_${new Date().toDateString()}`) || '{}');
        // Could update based on real progress
    }
};

// =========================================
// ACADEMY ENHANCEMENTS
// =========================================
const AcademyUI = {
    init() {
        console.log('📚 Academy initializing...');
        this.renderCourses();
        this.animateProgress();
    },

    renderCourses() {
        const courses = [
            {
                icon: '🐍',
                title: 'Python Fundamentals',
                progress: 65,
                lessons: 24,
                duration: '6h',
                students: 1247,
                description: 'Master Python basics from variables to functions'
            },
            {
                icon: '⚛️',
                title: 'JavaScript Mastery',
                progress: 42,
                lessons: 32,
                duration: '8h',
                students: 982,
                description: 'Deep dive into modern JavaScript and ES6+'
            },
            {
                icon: '🎨',
                title: 'Data Structures',
                progress: 23,
                lessons: 28,
                duration: '10h',
                students: 756,
                description: 'Arrays, linked lists, trees, and graphs'
            },
            {
                icon: '🚀',
                title: 'Algorithms',
                progress: 0,
                lessons: 36,
                duration: '12h',
                students: 1543,
                description: 'Sorting, searching, and optimization techniques'
            }
        ];

        const container = document.getElementById('courses-grid');
        if (container) {
            container.innerHTML = courses.map(course => `
                <div class="course-card fade-in">
                    <div class="course-thumbnail">
                        <span>${course.icon}</span>
                        <div class="course-progress-overlay">
                            <div class="course-progress-bar" data-progress="${course.progress}"></div>
                        </div>
                    </div>
                    <div class="course-info">
                        <h3 class="course-title">${course.title}</h3>
                        <div class="course-meta">
                            <span>📖 ${course.lessons} lessons</span>
                            <span>⏱️ ${course.duration}</span>
                            <span>👥 ${course.students}</span>
                        </div>
                        <p class="course-description">${course.description}</p>
                        <div class="course-stats-row">
                            <div class="course-stat-item">
                                <div class="course-stat-value">${course.progress}%</div>
                                <div class="course-stat-label">Progress</div>
                            </div>
                            <div class="course-stat-item">
                                <div class="course-stat-value">${course.lessons}</div>
                                <div class="course-stat-label">Lessons</div>
                            </div>
                        </div>
                    </div>
                </div>
            `).join('');
        }
    },

    animateProgress() {
        setTimeout(() => {
            document.querySelectorAll('.course-progress-bar').forEach(bar => {
                const progress = bar.getAttribute('data-progress');
                bar.style.width = progress + '%';
            });
        }, 300);
    }
};

// =========================================
// AUTO-INITIALIZE ON PAGE LOAD
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    // Detect which page we're on and initialize accordingly
    const path = window.location.pathname;

    if (path.includes('leaderboard')) {
        LeaderboardUI.init();
    } else if (path.includes('profile')) {
        ProfileUI.init();
    } else if (path.includes('challenges')) {
        ChallengesUI.init();
    } else if (path.includes('academy')) {
        AcademyUI.init();
    }
});

// Export for global access
window.LeaderboardUI = LeaderboardUI;
window.ProfileUI = ProfileUI;
window.ChallengesUI = ChallengesUI;
window.AcademyUI = AcademyUI;
