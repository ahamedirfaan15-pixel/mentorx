const axios = require('axios');
const dotenv = require('dotenv');

dotenv.config();

const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY;
const JUDGE0_URL = process.env.JUDGE0_URL || process.env.JUDGE0_API_URL || 'https://judge0-ce.p.rapidapi.com';

if (!RAPIDAPI_KEY) {
    console.error('❌ RAPIDAPI_KEY is missing in .env');
}

// --------------------------------------------------
// LANGUAGE MAPPING
// --------------------------------------------------
const LANGUAGE_MAP = {
    c: 50,
    python: 71,
    javascript: 63, // Added for compatibility
    java: 62        // Added for compatibility
};

// --------------------------------------------------
// AXIOS INSTANCE
// --------------------------------------------------
const judge0Client = axios.create({
    baseURL: JUDGE0_URL,
    headers: {
        'content-type': 'application/json',
        'X-RapidAPI-Key': RAPIDAPI_KEY,
        'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com'
    },
    timeout: 25000 // 25s timeout for requests
});

// --------------------------------------------------
// EXECUTION LOGIC
// --------------------------------------------------

/**
 * Executes code via Judge0: Submit -> Poll -> Return
 */
async function executeCode(code, languageId, input = '') {
    try {
        // Step 1: Submit
        const token = await submitSubmission(code, languageId, input);
        if (!token) throw new Error('Failed to get submission token');

        // Step 2: Poll
        const result = await pollSubmission(token);
        return result;

    } catch (error) {
        console.error('⚠️ Execution Error:', error.message);
        // Enhance error for the caller
        if (error.response) {
            throw new Error(`Judge0 API Error: ${error.response.status} ${JSON.stringify(error.response.data)}`);
        }
        throw error;
    }
}

/**
 * Submit code to Judge0 (with base64 encoding)
 */
async function submitSubmission(code, languageId, input) {
    // Base64 encode the code and input to prevent UTF-8 issues
    const payload = {
        source_code: Buffer.from(code).toString('base64'),
        language_id: languageId,
        stdin: Buffer.from(input).toString('base64')
    };

    const response = await judge0Client.post('/submissions?base64_encoded=true&wait=false', payload);
    return response.data.token;
}

/**
 * Poll submission status until finished or timeout
 */
async function pollSubmission(token) {
    const maxRetries = 30; // 30 seconds (1s interval)
    let attempts = 0;

    while (attempts < maxRetries) {
        attempts++;

        // Wait 1 second (polling interval)
        await new Promise(resolve => setTimeout(resolve, 1000));

        const response = await judge0Client.get(`/submissions/${token}?base64_encoded=true&fields=stdout,stderr,status,compile_output,time,memory`);
        const data = response.data;

        // Check status
        // 1: In Queue, 2: Processing
        // 3: Accepted, 4+: Errors (RE, TLE, CE, etc.)
        if (data.status.id >= 3) {
            return formatResult(data);
        }

        // If still processing, continue loop
    }

    throw new Error('Execution timed out (30s limit exceeded)');
}

/**
 * Format the output for the frontend (decode base64 responses)
 */
function formatResult(data) {
    return {
        success: data.status.id === 3, // 3 = Accepted
        stdout: data.stdout ? Buffer.from(data.stdout, 'base64').toString('utf-8').trim() : null,
        stderr: data.stderr ? Buffer.from(data.stderr, 'base64').toString('utf-8').trim() : null,
        compile_output: data.compile_output ? Buffer.from(data.compile_output, 'base64').toString('utf-8').trim() : null,
        status: data.status, // { id, description }
        execution_time: data.time,
        memory: data.memory
    };
}

module.exports = {
    executeCode,
    LANGUAGE_MAP
};
