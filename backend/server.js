require('dotenv').config();

console.log('=== MENTORIX SERVER STARTING ===');
console.log('Directory:', process.cwd());
console.log('SAMBANOVA_API_KEY:', process.env.SAMBANOVA_API_KEY ? 'LOADED' : 'NOT SET');
console.log('RAPIDAPI_KEY:', process.env.RAPIDAPI_KEY ? 'LOADED' : 'NOT SET');

const express = require('express');
const cors = require('cors');
const path = require('path');
const { executeCode } = require('./judge0'); // Used for pre-warm

const app = express();
const PORT = process.env.PORT || 3000;

// Verify API Key
if (!process.env.RAPIDAPI_KEY) {
    console.error("❌ ERROR: RAPIDAPI_KEY is missing from .env!");
    process.exit(1);
}

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files (HTML, CSS, JS) from parent directory
app.use(express.static(path.join(__dirname, '..')));

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'OK' });
});

// Load routers
try {
    const executeRouter = require('./routes/execute');
    app.use('/', executeRouter); // Mounts /execute
    console.log('✅ Execution Engine Loaded');
} catch (e) {
    console.error('❌ Execution Engine Route Failed:', e.message);
}

try {
    const challengesRouter = require('./challenges-api');
    app.use('/api', challengesRouter);
    console.log('✅ Challenges API Loaded');
} catch (e) {
    console.log('⚠️ Challenges API not loaded:', e.message);
}

try {
    const grokRouter = require('./grok-api');
    app.use('/api', grokRouter);
    console.log('✅ Grok API Loaded');
} catch (e) {
    console.log('⚠️ Grok API not loaded:', e.message);
}

// Start server
const startServer = (port) => {
    app.listen(port, async () => {
        console.log(`\n🚀 MENTORIX BACKEND: http://localhost:${port}`);
        console.log(`🎯 Endpoints: /execute, /api/*, /health\n`);

        // Pre-warm Compiler to reduce cold start
        try {
            console.log('🔥 Pre-warming Judge0 compiler...');
            await executeCode('print("warmup")', 71, ''); // Python warmup
            console.log('✅ Compiler pre-warmed & ready!');
        } catch (e) {
            console.log('⚠️ Warmup failed (non-critical):', e.message);
        }

    }).on('error', (err) => {
        if (err.code === 'EADDRINUSE') {
            console.error(`❌ FATAL: Port ${port} is busy.`);
            console.error('Do NOT auto-switch ports. Please free the port or update config.');
            process.exit(1);
        } else {
            console.error('Server error:', err.message);
            process.exit(1);
        }
    });
};

startServer(PORT);
