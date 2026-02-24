/* =========================================
   LESSON UI - Interactive lesson viewer with compiler
   ========================================= */

const LessonUI = {
    currentLanguage: null,
    currentLessonId: null,
    currentLesson: null,
    currentCourse: null,
    isExecuting: false,
    originalCode: '',

    init() {
        // Get parameters from URL
        const urlParams = new URLSearchParams(window.location.search);
        this.currentLanguage = urlParams.get('lang') || 'python';
        this.currentLessonId = parseInt(urlParams.get('lesson')) || 1;

        // Load course data
        this.loadCourse();

        // Initialize UI
        this.renderLesson();
        this.attachEventListeners();
    },

    loadCourse() {
        this.currentCourse = COURSES[this.currentLanguage];
        if (!this.currentCourse) {
            window.location.href = 'academy.html';
            return;
        }

        // Find current lesson
        const lessons = this.currentCourse.modules.beginner.lessons;
        this.currentLesson = lessons.find(l => l.id === this.currentLessonId);

        if (!this.currentLesson) {
            window.location.href = `course.html?lang=${this.currentLanguage}`;
            return;
        }
    },

    renderLesson() {
        // Update title
        document.getElementById('lesson-title-nav').textContent = this.currentLesson.title;

        // Render lesson content
        document.getElementById('lesson-content').innerHTML = this.currentLesson.content;

        // Load starter code into editor
        this.originalCode = this.currentLesson.starterCode || this.getDefaultCode();
        document.getElementById('code-editor').value = this.originalCode;

        // Update navigation buttons
        this.updateNavigationButtons();
    },

    getDefaultCode() {
        const defaults = {
            python: '# Write your Python code here\nprint("Hello, World!")\n',
            c: '#include <stdio.h>\n\nint main() {\n    printf("Hello, World!\\n");\n    return 0;\n}\n',
            java: 'class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, World!");\n    }\n}\n'
        };
        return defaults[this.currentLanguage] || '';
    },

    updateNavigationButtons() {
        const lessons = this.currentCourse.modules.beginner.lessons;
        const currentIndex = lessons.findIndex(l => l.id === this.currentLessonId);

        const prevBtn = document.getElementById('prev-lesson-btn');
        const nextBtn = document.getElementById('next-lesson-btn');

        // Previous button
        if (currentIndex === 0) {
            prevBtn.style.display = 'none';
        } else {
            prevBtn.style.display = 'flex';
        }

        // Next button
        if (currentIndex === lessons.length - 1) {
            nextBtn.textContent = 'Complete Course';
        }
    },

    attachEventListeners() {
        // Run code button
        document.getElementById('run-code-btn').addEventListener('click', () => this.runCode());

        // Reset code button
        document.getElementById('reset-code-btn').addEventListener('click', () => this.resetCode());

        // Clear output button
        document.getElementById('clear-output-btn').addEventListener('click', () => this.clearOutput());

        // Back to course button
        document.getElementById('back-to-course').addEventListener('click', () => {
            window.location.href = `course.html?lang=${this.currentLanguage}`;
        });

        // Complete lesson button
        document.getElementById('complete-lesson-btn').addEventListener('click', () => this.completeLesson());

        // Next lesson button
        document.getElementById('next-lesson-btn').addEventListener('click', () => this.nextLesson());

        // Previous lesson button
        document.getElementById('prev-lesson-btn').addEventListener('click', () => this.previousLesson());

        // Keyboard shortcut: Ctrl/Cmd + Enter to run
        document.getElementById('code-editor').addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                e.preventDefault();
                this.runCode();
            }
        });
    },

    async runCode() {
        if (this.isExecuting) {
            this.showOutput('⏳ Code is already executing. Please wait...', 'warning');
            return;
        }

        const code = document.getElementById('code-editor').value.trim();

        if (!code) {
            this.showOutput('❌ Error: Code editor is empty. Please write some code first.', 'error');
            return;
        }

        this.isExecuting = true;
        const runBtn = document.getElementById('run-code-btn');
        runBtn.disabled = true;
        runBtn.innerHTML = '<span class="spinner"></span> Running in secure sandbox...';

        this.showOutput('🔄 Executing code...', 'info');

        try {
            const response = await fetch('http://localhost:3000/execute', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    code: code,
                    language: this.currentLanguage,
                    input: ''
                })
            });

            const result = await response.json();

            if (result.status === 'success') {
                this.showOutput(result.stdout || '✅ Code executed successfully (no output)', 'success');
            } else {
                const errorMsg = result.stderr || result.compile_output || result.message || 'Unknown error';
                this.showOutput(`❌ Error:\n${errorMsg}`, 'error');
            }

        } catch (error) {
            console.error('Execution error:', error);
            this.showOutput(`❌ Failed to execute code:\n${error.message}\n\n💡 Make sure the backend server is running on http://localhost:3000`, 'error');
        } finally {
            this.isExecuting = false;
            runBtn.disabled = false;
            runBtn.innerHTML = '<svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg> RUN CODE';
        }
    },

    showOutput(text, type = 'info') {
        const outputElement = document.getElementById('code-output');
        outputElement.textContent = text;
        outputElement.className = `output-content ${type}`;
    },

    clearOutput() {
        document.getElementById('code-output').textContent = 'No output yet. Click RUN CODE to execute.';
        document.getElementById('code-output').className = 'output-content';
    },

    resetCode() {
        if (confirm('Reset code to original starter code? Your changes will be lost.')) {
            document.getElementById('code-editor').value = this.originalCode;
            this.clearOutput();
        }
    },

    completeLesson() {
        // Save completion to localStorage
        const storageKey = `academy_progress_${this.currentLanguage}`;
        let completed = JSON.parse(localStorage.getItem(storageKey) || '[]');

        if (!completed.includes(this.currentLessonId)) {
            completed.push(this.currentLessonId);
            localStorage.setItem(storageKey, JSON.stringify(completed));
        }

        // Show success message
        const btn = document.getElementById('complete-lesson-btn');
        btn.innerHTML = '<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg> Completed!';
        btn.style.background = '#10b981';

        setTimeout(() => {
            this.nextLesson();
        }, 1000);
    },

    nextLesson() {
        const lessons = this.currentCourse.modules.beginner.lessons;
        const currentIndex = lessons.findIndex(l => l.id === this.currentLessonId);

        if (currentIndex < lessons.length - 1) {
            const nextLesson = lessons[currentIndex + 1];
            window.location.href = `lesson.html?lang=${this.currentLanguage}&lesson=${nextLesson.id}`;
        } else {
            // Completed all lessons
            window.location.href = `course.html?lang=${this.currentLanguage}`;
        }
    },

    previousLesson() {
        const lessons = this.currentCourse.modules.beginner.lessons;
        const currentIndex = lessons.findIndex(l => l.id === this.currentLessonId);

        if (currentIndex > 0) {
            const prevLesson = lessons[currentIndex - 1];
            window.location.href = `lesson.html?lang=${this.currentLanguage}&lesson=${prevLesson.id}`;
        }
    }
};

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
    LessonUI.init();
});
