// Quick Gemini API Test
require('dotenv').config();
const https = require('https');

const API_KEY = process.env.GEMINI_API_KEY;
const MODEL = "gemini-flash-latest";

console.log('🧪 Testing Gemini API...');
console.log('Model:', MODEL);
console.log('API Key:', API_KEY ? 'Loaded ✓' : 'Missing ✗');

const payload = {
    contents: [{ parts: [{ text: "Say hello!" }] }],
    generationConfig: { temperature: 0.7, maxOutputTokens: 100 }
};

const options = {
    hostname: 'generativelanguage.googleapis.com',
    path: `/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
};

const req = https.request(options, (res) => {
    let data = '';
    res.on('data', (chunk) => data += chunk);
    res.on('end', () => {
        console.log('\n📡 Response Status:', res.statusCode);
        if (res.statusCode === 200) {
            const parsed = JSON.parse(data);
            const text = parsed.candidates?.[0]?.content?.parts?.[0]?.text;
            console.log('✅ SUCCESS! Response:', text);
        } else {
            console.log('❌ ERROR Response:', data);
        }
    });
});

req.on('error', (e) => console.error('❌ Network Error:', e.message));
req.write(JSON.stringify(payload));
req.end();
