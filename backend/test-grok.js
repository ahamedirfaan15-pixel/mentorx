// Test Grok API Endpoint
const testGrokAPI = async () => {
    try {
        console.log('Testing Grok API endpoint...\n');

        const response = await fetch('http://localhost:3000/api/grok/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                message: 'Hello, can you help me with Python?'
            })
        });

        const data = await response.json();

        console.log('✅ API Response:');
        console.log('Success:', data.success);
        console.log('Demo Mode:', data.demo || false);
        console.log('\nResponse:');
        console.log(data.response);
        console.log('\n✅ Grok API is working!');

        if (data.demo) {
            console.log('\n📝 Note: Running in demo mode. Add XAI_API_KEY to .env for real AI responses.');
        }

    } catch (error) {
        console.error('❌ Error:', error.message);
        console.log('\n⚠️ Server needs restart! Stop the server (Ctrl+C) and run "npm start" again.');
    }
};

testGrokAPI();
