/* =========================================
   GROK API - AI Mentor Module
   Powered by Groq (Llama 3 70B & 8B)
   Hyper-fast inference engine
   ========================================= */

const express = require('express');
const router = express.Router();
const https = require('https');
require('dotenv').config();

const GROQ_API_KEY = process.env.GROQ_API_KEY;
// Using Llama 3 for best balance of speed and reasoning
const FAST_MODEL = "llama-3.3-70b-versatile";
const SMART_MODEL = "llama-3.3-70b-versatile";

// --------------------------------------------------
// HELPER: Make HTTPS Request to Groq
// --------------------------------------------------
function callGroq(prompt, isJSON = false, systemMessage = "You are a helpful AI coding assistant.") {
    return new Promise((resolve, reject) => {
        if (!GROQ_API_KEY) {
            return reject(new Error("GROQ_API_KEY is missing in .env file"));
        }

        const payload = {
            model: isJSON ? SMART_MODEL : FAST_MODEL,
            messages: [
                { role: "system", content: systemMessage },
                { role: "user", content: prompt }
            ],
            temperature: 0.5,
            max_tokens: 1500,
            stream: false
        };

        // If JSON output is required, enforce it in prompt (Groq supports reliable JSON mode)
        if (isJSON) {
            payload.response_format = { type: "json_object" };
        }

        const options = {
            hostname: 'api.groq.com',
            path: '/openai/v1/chat/completions',
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${GROQ_API_KEY}`
            }
        };

        const req = https.request(options, (res) => {
            let data = '';
            res.setEncoding('utf8');
            res.on('data', (chunk) => data += chunk);
            res.on('end', () => {
                if (res.statusCode !== 200) {
                    console.error(`Groq API Error: ${res.statusCode}`, data);
                    return reject(new Error(`Groq API Error: ${res.statusCode}`));
                }

                try {
                    const parsed = JSON.parse(data);
                    const content = parsed.choices[0].message.content;

                    if (isJSON) {
                        try {
                            const jsonContent = JSON.parse(content);
                            resolve(jsonContent);
                        } catch (e) {
                            console.error("Failed to parse JSON from Groq:", content);
                            resolve({ error: "Invalid JSON response", raw: content });
                        }
                    } else {
                        resolve(content);
                    }
                } catch (e) {
                    reject(new Error(`Failed to parse response: ${e.message}`));
                }
            });
        });

        req.on('error', (e) => reject(e));
        req.write(JSON.stringify(payload));
        req.end();
    });
}

// --------------------------------------------------
// ROUTES (Compatible with existing Frontend)
// --------------------------------------------------

// POST /api/mentor/analyze - Enhanced Teaching Analysis
router.post('/mentor/analyze', async (req, res) => {
    try {
        const { code, error, attempts } = req.body;

        const systemMsg = `You are an expert Computer Science Professor with decades of experience. 
        Your goal is to provide deep, insightful, and pedagogical feedback to a student.
        Do NOT give the direct answer. Guide them to understanding.
        Tone: Encouraging, authoritative, detailed, scholarly but accessible.`;

        const userPrompt = `Student Code:
${code || '// No code provided'}

Error/Issue: ${error || 'Logic error'}
Attempts: ${attempts || 1}

Analyze this code deeply. Return a JSON object with this EXACT structure (no markdown formatting):
{
    "logic_score": 0-10 (Review logic soundness),
    "syntax_score": 0-10 (Review syntax correctness),
    "skill_gap_score": 0-10 (Inverse of skill level shown),
    "syntax_issues": ["Detailed syntax error explanation 1", "Explanation 2"],
    "logic_issues": ["Deep logic flaw explanation 1", "Explanation 2"],
    "concept_review": "A detailed, paragraph-length explanation of the underlying CS concept they missed. Use analogies.",
    "visual_tip": "A creative text-based diagram/representation of the data structure or flow to help visualization.",
    "fix_suggestion": "A high-level strategic advice on how to approach the fix.",
    "next_steps": [
        "Step 1: Actionable instruction",
        "Step 2: Actionable instruction",
        "Step 3: Actionable instruction"
    ],
    "weakness": "The specific topic they are struggling with (e.g. Hash Maps)"
}`;

        console.log("🚀 Sending Analysis Request to Groq...");
        const response = await callGroq(userPrompt, true, systemMsg);

        // Ensure structure exists even if AI fails slightly
        const safeResponse = {
            logic_score: response.logic_score ?? 5,
            syntax_score: response.syntax_score ?? 5,
            skill_gap_score: response.skill_gap_score ?? 5,
            syntax_issues: response.syntax_issues || ["Could not parse specific syntax issues."],
            logic_issues: response.logic_issues || ["Could not analyze specific logic issues."],
            concept_review: response.concept_review || "Review the fundamental concepts of this problem.",
            visual_tip: response.visual_tip || "🔍 Visualize your data flow step by step.",
            fix_suggestion: response.fix_suggestion || "Try debugging by printing variables.",
            next_steps: response.next_steps || ["Review inputs", "Check logic", "Test again"],
            weakness: response.weakness || "General Logic"
        };

        res.json(safeResponse);

    } catch (error) {
        console.error("Analysis failed:", error.message);
        res.status(500).json({
            logic_score: 0,
            syntax_score: 0,
            concept_review: "AI Analysis Failed. Please check console.",
            next_steps: ["Check server connection", "Try again later"]
        });
    }
});

// POST /api/mentor/interview - Post-Success Interview Questions
router.post('/mentor/interview', async (req, res) => {
    try {
        const { code, problemId } = req.body;

        const systemMsg = `You are a technical interviewer. Generate 3 follow-up questions for a coding problem. Return JSON array.`;

        const userPrompt = `User just solved problem: ${problemId}.
        
        Their Code:
        ${code}
        
        Generate 3 interview questions testing complexity, optimization, and edge cases.
        Output strictly a JSON array of objects: [{"question": "...", "hint": "..."}]`;

        console.log("🎤 Sending Interview Request to Groq...");
        const questions = await callGroq(userPrompt, true, systemMsg);

        // Handle if Groq returns an object with "questions" key instead of array
        let finalQuestions = Array.isArray(questions) ? questions : (questions.questions || []);

        if (finalQuestions.length === 0) {
            finalQuestions = [
                { question: "What is the time complexity?", hint: "Count the loops" },
                { question: "How would you handle large inputs?", hint: "Think about memory" }
            ];
        }

        res.json(finalQuestions);

    } catch (error) {
        console.error("Interview gen failed:", error.message);
        res.json([
            { question: "Can you explain your approach?", hint: "Walk through logic" },
            { question: "What is the Big O complexity?", hint: "Time vs Space" }
        ]);
    }
});

// POST /api/grok/chat - General AI Assistant
router.post('/grok/chat', async (req, res) => {
    try {
        const { message, context } = req.body;

        const systemMsg = `You are Mentorix, a friendly and expert AI coding tutor. 
        Keep answers concise (under 3 sentences unless asked for details).
        Use emojis occasionally. 
        If code is requested, provide it in markdown.`;

        const userPrompt = `Context: ${JSON.stringify(context || {})}
        User: ${message}`;

        console.log("💬 Sending Chat Request to Groq...");
        const reply = await callGroq(userPrompt, false, systemMsg);

        res.json({ reply: reply });

    } catch (error) {
        console.error("Chat failed:", error.message);
        res.json({ reply: "I'm having trouble connecting to my brain (Groq). Please try again." });
    }
});

module.exports = router;
