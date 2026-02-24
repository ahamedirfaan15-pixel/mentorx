const express = require('express');
const router = express.Router();
const Judge0 = require('../judge0');
const { executeCode } = require('../judge0');

// --------------------------------------------------
// RATE LIMITING (Memory Based)
// --------------------------------------------------
const activeSessions = new Set();

/**
 * Limit to 1 executions per user at a time
 */
const rateLimiter = (req, res, next) => {
    const userId = req.body.userId || req.ip; // Fallback to IP if no user ID

    if (activeSessions.has(userId)) {
        return res.status(429).json({
            success: false,
            message: 'Execution in progress (1 active session permitted). Please wait.'
        });
    }

    // Mark as active
    activeSessions.add(userId);

    // Continue
    next();
};

/**
 * Release rate limit on finish
 */
const releaseRateLimit = (req) => {
    const userId = req.body.userId || req.ip;
    activeSessions.delete(userId);
};

// --------------------------------------------------
// EXECUTE ENDPOINT
// --------------------------------------------------
router.post('/execute', rateLimiter, async (req, res) => {
    const { code, language, input } = req.body;

    // Validate Language
    // User sends 'c', 'python', 'javascript', 'java'
    const langId = Judge0.LANGUAGE_MAP[language?.toLowerCase()];
    if (!langId) {
        releaseRateLimit(req);
        return res.status(400).json({
            success: false,
            message: `Unsupported language: ${language}. Only C (50), Python (71), JS (63), Java (62) supported.`
        });
    }

    // Validate Code
    if (!code || code.trim().length === 0) {
        releaseRateLimit(req);
        return res.status(400).json({ success: false, message: 'Code cannot be empty.' });
    }

    if (code.length > 10000) { // 10KB limit
        releaseRateLimit(req);
        return res.status(413).json({ success: false, message: 'Code size exceeds 10KB limit.' });
    }

    try {
        console.log(`🚀 Executing ${language} code...`);
        const result = await executeCode(code, langId, input || '');

        res.json({
            success: true,
            execution: result
        });

    } catch (error) {
        console.error('❌ Execution Failed:', error.message);
        res.status(500).json({
            success: false,
            message: 'Execution Engine Error',
            details: error.message
        });
    } finally {
        releaseRateLimit(req);
    }
});

module.exports = router;
