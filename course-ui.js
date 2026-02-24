/* =========================================
   COURSE UI - Handles course view logic
   ========================================= */

const CourseUI = {
    currentLanguage: null,
    currentCourse: null,
    completedLessons: new Set(),

    init() {
        // Get language from URL parameter
        const urlParams = new URLSearchParams(window.location.search);
        this.currentLanguage = urlParams.get('lang') || 'python';

        // Load course data
        this.loadCourse();

        // Load progress from localStorage
        this.loadProgress();

        // Render UI
        this.renderCourse();
    },

    loadCourse() {
        this.currentCourse = COURSES[this.currentLanguage];
        if (!this.currentCourse) {
            window.location.href = 'academy.html';
            return;
        }
    },

    loadProgress() {
        const savedProgress = localStorage.getItem(`academy_progress_${this.currentLanguage}`);
        if (savedProgress) {
            this.completedLessons = new Set(JSON.parse(savedProgress));
        }
    },

    saveProgress() {
        localStorage.setItem(
            `academy_progress_${this.currentLanguage}`,
            JSON.stringify([...this.completedLessons])
        );
    },

    renderCourse() {
        // Update header
        document.getElementById('course-icon').textContent = this.currentCourse.icon;
        document.getElementById('course-title').textContent = this.currentCourse.title;
        document.getElementById('course-description').textContent = this.currentCourse.description;

        // Render lessons
        this.renderLessons();

        // Update progress
        this.updateProgress();
    },

    renderLessons() {
        const lessonsContainer = document.getElementById('lessons-list');
        lessonsContainer.innerHTML = '';

        const beginnerModule = this.currentCourse.modules.beginner;
        const lessons = beginnerModule.lessons;

        lessons.forEach((lesson, index) => {
            const isCompleted = this.completedLessons.has(lesson.id);

            const lessonCard = document.createElement('div');
            lessonCard.className = `lesson-card ${isCompleted ? 'completed' : ''}`;

            lessonCard.innerHTML = `
                <div class="lesson-number">${lesson.id}</div>
                <div class="lesson-info">
                    <h3>${lesson.title}</h3>
                    <p>${lesson.duration}</p>
                </div>
                <div class="lesson-status">
                    ${isCompleted ?
                    '<svg width="24" height="24" fill="none" stroke="#10b981" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>' :
                    '<svg width="24" height="24" fill="none" stroke="var(--primary-color)" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>'
                }
                </div>
            `;

            // All lessons are clickable - no locks
            lessonCard.style.cursor = 'pointer';
            lessonCard.onclick = () => this.openLesson(lesson.id);

            lessonsContainer.appendChild(lessonCard);
        });
    },

    updateProgress() {
        const totalLessons = this.currentCourse.modules.beginner.lessons.length;
        const completedCount = this.completedLessons.size;
        const percentage = (completedCount / totalLessons) * 100;

        document.getElementById('progress-text').textContent =
            `${completedCount} of ${totalLessons} lessons completed`;
        document.getElementById('progress-fill').style.width = `${percentage}%`;
    },

    openLesson(lessonId) {
        window.location.href = `lesson.html?lang=${this.currentLanguage}&lesson=${lessonId}`;
    },

    markLessonComplete(lessonId) {
        this.completedLessons.add(lessonId);
        this.saveProgress();
        this.updateProgress();
        this.renderLessons();
    }
};

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
    CourseUI.init();
});
