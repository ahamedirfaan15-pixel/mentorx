// Quick API Test Script
require('dotenv').config();
const axios = require('axios');

const JUDGE0_API = process.env.JUDGE0_API_URL || 'https://judge0-ce.p.rapidapi.com';
const API_HEADERS = {
    'content-type': 'application/json',
    'X-RapidAPI-Key': process.env.RAPIDAPI_KEY,
    'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com'
};

async function testAPI() {
    console.log('\n🔍 TESTING JUDGE0 API CONNECTION...\n');

    // Test 1: Check API Key
    console.log('1️⃣ Checking API Configuration:');
    console.log(`   API URL: ${JUDGE0_API}`);
    console.log(`   API Key: ${process.env.RAPIDAPI_KEY ? '✅ Present (Hidden)' : '❌ MISSING!'}`);

    if (!process.env.RAPIDAPI_KEY) {
        console.log('\n❌ ERROR: RAPIDAPI_KEY not found in .env file!\n');
        process.exit(1);
    }

    // Test 2: Submit a simple Python code
    console.log('\n2️⃣ Testing Python Execution (Judge0 ID: 71):');
    try {
        const response = await axios.post(
            `${JUDGE0_API}/submissions?base64_encoded=false&wait=true`,
            {
                source_code: 'print("API Working!")',
                language_id: 71,
                stdin: ''
            },
            { headers: API_HEADERS }
        );

        console.log(`   Status: ${response.data.status.description}`);
        console.log(`   Output: ${response.data.stdout ? response.data.stdout.trim() : 'None'}`);
        console.log(`   ✅ Python execution SUCCESSFUL!`);
    } catch (error) {
        console.log(`   ❌ ERROR: ${error.response ? error.response.data : error.message}`);
    }

    // Test 3: Submit a simple C code
    console.log('\n3️⃣ Testing C Execution (Judge0 ID: 50):');
    try {
        const response = await axios.post(
            `${JUDGE0_API}/submissions?base64_encoded=false&wait=true`,
            {
                source_code: '#include <stdio.h>\nint main(){printf("C Works!");return 0;}',
                language_id: 50,
                stdin: ''
            },
            { headers: API_HEADERS }
        );

        console.log(`   Status: ${response.data.status.description}`);
        console.log(`   Output: ${response.data.stdout ? response.data.stdout.trim() : 'None'}`);
        console.log(`   ✅ C execution SUCCESSFUL!`);
    } catch (error) {
        console.log(`   ❌ ERROR: ${error.response ? error.response.data : error.message}`);
    }

    console.log('\n✅ API TEST COMPLETE!\n');
}

testAPI();
