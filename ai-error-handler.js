/* =========================================
   MENTORIX - AI ERROR HANDLER
   Graceful handling of AI quota limits
   Frontend Only - Better UX
   ========================================= */

const AIErrorHandler = {
    // Show friendly error message
    showQuotaExceeded() {
        const modal = this.createErrorModal(
            '🤖 AI Taking a Break',
            'Our AI mentor has reached its daily quota. Don\'t worry - you can still:',
            [
                '✅ Solve problems and run code',
                '✅ View test results',
                '✅ Earn coins and track progress',
                '✅ Access all challenges'
            ],
            'The AI features will be back tomorrow or after upgrading!'
        );
        document.body.appendChild(modal);
        setTimeout(() => modal.classList.add('active'), 10);
    },

    // Show rate limit error (temporary)
    showRateLimit(retrySeconds) {
        const minutes = Math.ceil(retrySeconds / 60);
        const modal = this.createErrorModal(
            '⏰ AI Cooling Down',
            `Please wait ${minutes} minute${minutes > 1 ? 's' : ''} before trying again.`,
            [
                '💡 The AI is processing other requests',
                '⏳ This is temporary - just a brief pause',
                '🚀 All other features work normally'
            ],
            'Continue coding while you wait!'
        );
        document.body.appendChild(modal);
        setTimeout(() => modal.classList.add('active'), 10);
    },

    // Show generic AI error
    showGenericError() {
        const modal = this.createErrorModal(
            '⚠️ AI Temporarily Unavailable',
            'The AI service is currently unavailable.',
            [
                '✅ Your code will still run',
                '✅ Tests will still work',
                '✅ Progress is saved',
                '💡 Try again in a few moments'
            ],
            'Everything else works perfectly!'
        );
        document.body.appendChild(modal);
        setTimeout(() => modal.classList.add('active'), 10);
    },

    // Create error modal HTML
    createErrorModal(title, message, points, footer) {
        const modal = document.createElement('div');
        modal.className = 'ai-error-modal';
        modal.innerHTML = `
            <div class="ai-error-overlay" onclick="this.parentElement.remove()"></div>
            <div class="ai-error-content">
                <div class="ai-error-header">
                    <h2>${title}</h2>
                    <button class="ai-error-close" onclick="this.closest('.ai-error-modal').remove()">×</button>
                </div>
                <div class="ai-error-body">
                    <p class="ai-error-message">${message}</p>
                    <ul class="ai-error-points">
                        ${points.map(point => `<li>${point}</li>`).join('')}
                    </ul>
                    <p class="ai-error-footer">${footer}</p>
                </div>
                <div class="ai-error-actions">
                    <button class="btn btn-primary" onclick="this.closest('.ai-error-modal').remove()">
                        Got it! Continue Coding
                    </button>
                </div>
            </div>
        `;
        return modal;
    },

    // Handle API response
    handleAPIError(error, response) {
        // Check if it's a 429 (quota exceeded)
        if (response && response.status === 429) {
            const data = response.data || {};

            // Check if it's daily quota exceeded
            if (data.message && data.message.includes('quota')) {
                this.showQuotaExceeded();
                return 'quota_exceeded';
            }

            // Check if it's rate limit with retry time
            const retrySeconds = this.extractRetrySeconds(data);
            if (retrySeconds) {
                this.showRateLimit(retrySeconds);
                return 'rate_limited';
            }
        }

        // Generic error
        this.showGenericError();
        return 'generic_error';
    },

    // Extract retry seconds from response
    extractRetrySeconds(data) {
        if (data.details) {
            const retryInfo = data.details.find(d => d['@type']?.includes('RetryInfo'));
            if (retryInfo && retryInfo.retryDelay) {
                return parseInt(retryInfo.retryDelay);
            }
        }
        return null;
    }
};

// Export for global access
window.AIErrorHandler = AIErrorHandler;
