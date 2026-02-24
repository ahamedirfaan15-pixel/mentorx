const axios = require('axios');

const API_URL = 'http://localhost:3000';

async function testJava() {
    console.log("🔍 Testing Java Execution on " + API_URL);

    const payload = {
        code: `import java.util.Scanner;
class Main {
    public static void main(String[] args) {
        System.out.println("Hello Java");
    }
}`,
        language: "java",
        input: ""
    };

    try {
        const response = await axios.post(`${API_URL}/execute`, payload);
        console.log("✅ Response:", response.status, response.data);

        if (response.data.status === "success" && response.data.stdout.trim() === "Hello Java") {
            console.log("🎉 Java is WORKING!");
        } else {
            console.log("⚠️ Java executed but output mismatch or error:", response.data);
        }

    } catch (error) {
        console.error("❌ Execution Failed:");
        if (error.response) {
            console.error(`Status: ${error.response.status}`);
            console.error(`Data:`, error.response.data);

            if (error.response.data.message && error.response.data.message.includes("Unsupported language")) {
                console.error("\n🚨 DIAGNOSIS: The server does not recognize 'java'.");
                console.error("👉 ACTION REQUIRED: You must RESTART your backend server (node server.js) to apply the changes!");
            }
        } else {
            console.error(error.message);
        }
    }
}

testJava();
