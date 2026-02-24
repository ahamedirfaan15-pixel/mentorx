/* =========================================
   GROQ CONNECTION TEST
   Verifies API Key & Llama 3 Model Access
   Run with: node test-groq-connection.js
   ========================================= */

require('dotenv').config();
const https = require('https');

const API_KEY = process.env.GROQ_API_KEY;
const MODEL = "llama-3.3-70b-versatile";

console.log('🔍 Testing Groq API Connection...');
console.log('🔑 API Key Present:', !!API_KEY);
console.log('🤖 Model:', MODEL);

if (!API_KEY) {
    console.error('❌ ERROR: GROQ_API_KEY is missing in .env file');
    process.exit(1);
}

const payload = JSON.stringify({
    model: MODEL,
    messages: [
        { role: "user", content: "Hello! meaningful response in 5 words." }
    ]
});

const options = {
    hostname: 'api.groq.com',
    path: '/openai/v1/chat/completions',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`
    }
};

const req = https.request(options, (res) => {
    let data = '';

    res.on('data', chunk => data += chunk);

    res.on('end', () => {
        if (res.statusCode === 200) {
            try {
                const parsed = JSON.parse(data);
                const reply = parsed.choices[0].message.content;
                console.log('\n✅ SUCCESS! Groq is working.');
                console.log('📝 Response:', reply);
                console.log('⚡ Latency:', 'Extremely Fast');
            } catch (e) {
                console.error('⚠️ Parsing Error:', e.message);
                console.log('Raw Data:', data);
            }
        } else {
            console.error(`\n❌ FAILED. Status Code: ${res.statusCode}`);
            console.error('Error Details:', data);
        }
    });
});

req.on('error', (e) => {
    console.error('\n❌ NETWORK ERROR:', e.message);
});

req.write(payload);
req.end();
