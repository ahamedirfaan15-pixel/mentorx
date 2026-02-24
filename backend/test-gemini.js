require('dotenv').config();
const https = require('https');

const API_KEY = process.env.GEMINI_API_KEY;

if (!API_KEY) {
    console.error("❌ GEMINI_API_KEY is missing from .env");
    process.exit(1);
}

console.log("🔍 Checking available Gemini models...");

const options = {
    hostname: 'generativelanguage.googleapis.com',
    path: `/v1beta/models?key=${API_KEY}`,
    method: 'GET',
    headers: {
        'Content-Type': 'application/json'
    }
};

const req = https.request(options, (res) => {
    let responseBody = '';

    res.on('data', chunk => {
        responseBody += chunk;
    });

    res.on('end', () => {
        if (res.statusCode === 200) {
            try {
                const parsed = JSON.parse(responseBody);
                console.log("✅ AVAILABLE MODELS (That support content generation):");

                let found = false;
                if (parsed.models) {
                    parsed.models.forEach(m => {
                        // Filter for models that generate content
                        if (m.supportedGenerationMethods && m.supportedGenerationMethods.includes("generateContent")) {
                            // Highlight standard models
                            const isStandard = m.name.includes("gemini-1.5") || m.name.includes("gemini-pro");
                            const prefix = isStandard ? "⭐" : "-";
                            console.log(`${prefix} ${m.name.replace("models/", "")}`);
                            found = true;
                        }
                    });
                }

                if (!found) {
                    console.log("⚠️ No generation models found for this key!");
                }

            } catch (e) {
                console.error("❌ JSON Parse Error:", e.message);
                console.log(responseBody);
            }
        } else {
            console.error(`❌ FAILED Status: ${res.statusCode}`);
            console.log("Response:", responseBody);
        }
    });
});

req.on('error', (e) => {
    console.error("❌ Network Error:", e.message);
});

req.end();
