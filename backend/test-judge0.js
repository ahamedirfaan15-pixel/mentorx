require('dotenv').config();
const axios = require('axios');

const API_KEY = process.env.RAPIDAPI_KEY;
const API_URL = process.env.JUDGE0_API_URL || 'https://judge0-ce.p.rapidapi.com';

console.log('--- Testing Judge0 API Connection ---');
console.log(`URL: ${API_URL}`);
console.log(`Key: ${API_KEY ? 'Present (starts with ' + API_KEY.substring(0, 4) + '...)' : 'MISSING'}`);

if (!API_KEY) {
    console.error('❌ Error: RAPIDAPI_KEY is missing in .env');
    process.exit(1);
}

async function verifyJudge0() {
    try {
        console.log('\n1. Sending simple validation request (Get Languages)...');
        const languagesHandler = await axios.get(`${API_URL}/languages`, {
            headers: {
                'X-RapidAPI-Key': API_KEY,
                'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com'
            }
        });
        console.log(`✅ Auth Successful! Found ${languagesHandler.data.length} languages.`);

        console.log('\n2. Testing Code Execution (Python print)...');
        const submission = await axios.post(`${API_URL}/submissions?base64_encoded=false&wait=true`, {
            source_code: 'print("Judge0 Connection Verified!")',
            language_id: 71, // Python
            stdin: ''
        }, {
            headers: {
                'Content-Type': 'application/json',
                'X-RapidAPI-Key': API_KEY,
                'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com'
            }
        });

        if (submission.data.stdout && submission.data.stdout.trim() === 'Judge0 Connection Verified!') {
            console.log('✅ Execution Successful!');
            console.log(`Output: "${submission.data.stdout.trim()}"`);
            console.log('\n🎉 YOUR API KEY IS WORKING PERFECTLY.');
        } else {
            console.log('⚠️ Execution finished but output mismatch.');
            console.log('Result:', submission.data);
        }

    } catch (error) {
        console.error('❌ FAILURE: Judge0 Check Failed');
        if (error.response) {
            console.error(`Status: ${error.response.status}`);
            console.error('Message:', JSON.stringify(error.response.data, null, 2));
        } else {
            console.error('Error:', error.message);
        }
    }
}

verifyJudge0();
