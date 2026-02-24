const axios = require('axios');

const API_URL = 'http://localhost:3000/execute';

async function test(name, payload) {
    console.log(`\n--- Test: ${name} ---`);
    try {
        const response = await axios.post(API_URL, payload);
        console.log('Response:', JSON.stringify(response.data, null, 2));
    } catch (error) {
        if (error.response) {
            console.log('Error Response:', JSON.stringify(error.response.data, null, 2));
        } else {
            console.log('Error:', error.message);
        }
    }
}

async function runTests() {
    // 1. Success
    await test('Success (Python)', {
        code: 'print("Mentorix working")',
        language: 'python'
    });

    // 2. Syntax Error
    await test('Syntax Error (Python)', {
        code: 'if True',
        language: 'python'
    });

    // 3. Runtime Error
    await test('Runtime Error (Python)', {
        code: '1/0',
        language: 'python'
    });

    // 4. Concurrency Test
    console.log('\n--- Test: Concurrency ---');
    const p1 = axios.post(API_URL, { code: 'import time; time.sleep(2); print("Done")', language: 'python' });
    const p2 = axios.post(API_URL, { code: 'print("Instant")', language: 'python' });

    try {
        const [r1, r2] = await Promise.allSettled([p1, p2]);
        console.log('Request 1 Result:', r1.status === 'fulfilled' ? 'Success' : 'Failed');
        if (r2.status === 'fulfilled') {
            console.log('Request 2 Result: Success (Unexpected!)');
        } else {
            console.log('Request 2 Result: Blocked as expected', r2.reason.response?.data?.message);
        }
    } catch (e) {
        console.log('Concurrency error:', e.message);
    }
}

runTests();
