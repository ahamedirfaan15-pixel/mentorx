/* =========================================
   MENTORIX AI MENTOR ENGINE
   Curriculum-Aware Intelligent Teaching System
   ========================================= */

const MentorixAI = {
    conversationHistory: [],
    currentContext: null,  // Current lesson context
    weakTopics: {},        // Track struggling areas

    // =========================================
    // INITIALIZATION
    // =========================================
    init() {
        this.loadWeakTopics();
        this.bindEvents();
        console.log('🧠 Mentorix AI Mentor Initialized');
    },

    bindEvents() {
        // Send message on button click
        document.getElementById('send-btn')?.addEventListener('click', () => this.handleUserMessage());

        // Send message on Enter
        document.getElementById('user-input')?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.handleUserMessage();
            }
        });

        // Quick action buttons
        document.querySelectorAll('.quick-action').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.target.dataset.action;
                this.handleQuickAction(action);
            });
        });
    },

    // =========================================
    // SET LESSON CONTEXT
    // =========================================
    setContext(lessonTopic, language) {
        this.currentContext = {
            topic: lessonTopic,
            language: language,
            timestamp: Date.now()
        };
        console.log(`📚 Context set: ${lessonTopic} (${language})`);
    },

    // =========================================
    // HANDLE USER MESSAGE
    // =========================================
    async handleUserMessage() {
        const input = document.getElementById('user-input');
        const message = input.value.trim();

        if (!message) return;

        // Clear input
        input.value = '';

        // Display user message
        this.displayMessage(message, 'user');

        // Add to history
        this.conversationHistory.push({ role: 'user', content: message });

        // Show typing indicator
        this.showTyping();

        // Generate response (slight delay for UX)
        await this.delay(500);

        // Get AI response
        const response = await this.generateResponse(message);

        // Hide typing and display response
        this.hideTyping();
        this.displayMessage(response, 'assistant');

        // Add to history
        this.conversationHistory.push({ role: 'assistant', content: response });
    },

    // =========================================
    // GENERATE INTELLIGENT RESPONSE (Powered by Gemini)
    // =========================================
    async generateResponse(userMessage) {
        try {
            // Build context for AI
            const contextInfo = this.currentContext
                ? `User is currently learning: ${this.currentContext.topic} in ${this.currentContext.language}`
                : 'General programming help';

            // Call Gemini via backend
            const baseUrl = window.API_BASE_URL || 'http://localhost:3000';
            const response = await fetch(`${baseUrl}/api/grok/chat`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: userMessage,
                    context: contextInfo
                })
            });

            if (!response.ok) {
                throw new Error(`Server returned ${response.status}`);
            }

            const data = await response.json();

            if (data.reply) {
                return data.reply;
            } else {
                throw new Error('No reply from AI');
            }

        } catch (error) {
            console.error('AI Error:', error);

            // Fallback to local knowledge base on error
            return this.fallbackResponse(userMessage);
        }
    },

    // Fallback if backend is unavailable
    fallbackResponse(userMessage) {
        const lowerMessage = userMessage.toLowerCase();

        // Basic greetings
        if (lowerMessage.match(/^(hi|hello|hey)/)) {
            return "👋 Hi! I'm your AI mentor. The AI service is temporarily unavailable, but I can still help with basic questions. What would you like to know?";
        }

        // Check knowledge base
        const topicMatch = this.matchTopic(lowerMessage);
        if (topicMatch) {
            return this.explainTopic(topicMatch, lowerMessage);
        }

        return "⚠️ I'm having trouble connecting to my AI brain right now. Please check that the backend server is running on http://localhost:3000, or try again in a moment.";
    },

    // =========================================
    // CODE ANALYSIS (Debugging Assistant)
    // =========================================
    containsCode(message) {
        return message.includes('```') ||
            message.includes('function ') ||
            message.includes('def ') ||
            message.includes('int ') ||
            message.includes('for (') ||
            message.includes('while (') ||
            /\{[\s\S]*\}/.test(message);
    },

    handleCodeAnalysis(message) {
        // Detect language
        const language = this.detectLanguage(message);

        // Common issues to check
        const issues = [];

        // Check for common syntax errors
        if (message.includes('= =')) {
            issues.push({
                what: "Extra space in comparison operator",
                why: "You have '= =' instead of '=='. The double equals should be together.",
                fix: "Change '= =' to '=='",
                concept: "Operators"
            });
        }

        if (message.includes('==') && message.includes('if') && !message.includes('{') && language === 'c' || language === 'java') {
            issues.push({
                what: "Missing braces after if statement",
                why: "In C/Java, it's best practice to always use {} even for single statements.",
                fix: "Add { } around your if body",
                concept: "Conditionals"
            });
        }

        if (/for\s*\([^;]*;[^;]*;[^)]*\)\s*;/.test(message)) {
            issues.push({
                what: "Semicolon after for loop",
                why: "A semicolon immediately after for() means the loop body is empty - it does nothing!",
                fix: "Remove the semicolon after the for() parenthesis",
                concept: "Loops"
            });
        }

        if (/(\w+)\s*=\s*\1\s*\+\s*1/.test(message) && language === 'c') {
            issues.push({
                what: "Consider using increment operator",
                why: "Instead of 'i = i + 1', you can use 'i++' which is more idiomatic.",
                fix: "Use 'i++' or 'i += 1' instead",
                concept: "Operators"
            });
        }

        if (message.includes('malloc') && !message.includes('free')) {
            issues.push({
                what: "Potential memory leak",
                why: "You're using malloc() but I don't see a corresponding free(). This can cause memory leaks.",
                fix: "Make sure to call free() on the allocated memory when you're done using it",
                concept: "Memory Management"
            });
        }

        if (message.includes('scanf') && !message.includes('&') && message.includes('%d')) {
            issues.push({
                what: "Missing & in scanf",
                why: "When using scanf for integers/floats, you need & before the variable name.",
                fix: "Use scanf(\"%d\", &variable) - note the & symbol",
                concept: "Input/Output"
            });
        }

        // Generate response
        if (issues.length > 0) {
            let response = "🔍 **Code Analysis Complete**\n\n";
            response += `I detected ${issues.length} potential issue${issues.length > 1 ? 's' : ''}:\n\n`;

            issues.forEach((issue, i) => {
                response += `**Issue ${i + 1}: ${issue.what}**\n`;
                response += `• Why: ${issue.why}\n`;
                response += `• Fix: ${issue.fix}\n`;
                response += `• Review: ${issue.concept}\n\n`;
            });

            response += "💡 **Pro Tip:** Read your code line by line out loud. You'll often catch errors your brain glossed over!";

            // Track weak topic
            issues.forEach(issue => this.trackWeakTopic(issue.concept));

            return response;
        }

        // No obvious issues found
        return `🔍 **Code Review Complete**

I looked at your code and didn't find obvious syntax errors. Here's what to check:

1. **Logic Flow**: Trace through with sample inputs
2. **Edge Cases**: What happens with empty input? Zero? Negative numbers?
3. **Return Values**: Are you returning the right thing?

If you're getting a specific error, paste the error message and I'll explain it!

💡 **Debugging Tip:** Add print statements at key points to see what values your variables have.`;
    },

    detectLanguage(code) {
        if (code.includes('#include') || code.includes('printf')) return 'c';
        if (code.includes('def ') || code.includes('print(')) return 'python';
        if (code.includes('public class') || code.includes('System.out')) return 'java';
        if (code.includes('function ') || code.includes('console.log')) return 'javascript';
        return 'unknown';
    },

    // =========================================
    // COMPILER ERROR EXPLANATION
    // =========================================
    matchCompilerError(message) {
        const errors = Object.keys(window.COMPILER_ERRORS || {});
        for (const error of errors) {
            if (message.includes(error.replace(/_/g, ' '))) {
                return error;
            }
        }

        // Additional patterns
        if (message.includes('segfault') || message.includes('segment')) return 'segmentation fault';
        if (message.includes('nullpointer') || message.includes('null reference')) return 'null pointer';
        if (message.includes('never stops') || message.includes('keeps running')) return 'infinite loop';

        return null;
    },

    explainError(errorType) {
        const error = window.COMPILER_ERRORS?.[errorType];
        if (!error) {
            return "I'm not sure about that specific error. Could you paste the exact error message?";
        }

        let response = `🚨 **${errorType.toUpperCase()}**\n\n`;
        response += `**What it means:** ${error.meaning}\n\n`;
        response += `**Common causes:**\n`;
        error.causes.forEach(cause => {
            response += `• ${cause}\n`;
        });
        response += `\n**How to fix:** ${error.fix}\n\n`;
        response += `**Prevention:** ${error.prevention}\n\n`;
        response += `💡 Need me to look at your code? Paste it here!`;

        return response;
    },

    // =========================================
    // TOPIC EXPLANATION
    // =========================================
    matchTopic(message) {
        const knowledge = window.MENTORIX_KNOWLEDGE || {};
        const topics = Object.keys(knowledge);

        // Direct match
        for (const topic of topics) {
            const topicName = knowledge[topic].topic.toLowerCase();
            if (message.includes(topicName)) {
                return topic;
            }
        }

        // Keyword matching
        const keywordMap = {
            'variable': 'variables',
            'type': 'dataTypes',
            'data type': 'dataTypes',
            'operator': 'operators',
            'if': 'conditionals',
            'else': 'conditionals',
            'condition': 'conditionals',
            'loop': 'loops',
            'for loop': 'loops',
            'while': 'loops',
            'function': 'functions',
            'method': 'functions',
            'def': 'functions',
            'array': 'arrays',
            'list': 'arrays',
            'string': 'strings',
            'text': 'strings',
            'pointer': 'pointers',
            'memory': 'memoryManagement',
            'malloc': 'memoryManagement',
            'class': 'oop',
            'object': 'oop',
            'inheritance': 'oop',
            'try': 'exceptionHandling',
            'catch': 'exceptionHandling',
            'exception': 'exceptionHandling',
            'error handling': 'exceptionHandling',
            'file': 'fileHandling',
            'read file': 'fileHandling',
            'write file': 'fileHandling',
            'thread': 'multithreading',
            'concurrent': 'multithreading',
            'data structure': 'dataStructures',
            'linked list': 'dataStructures',
            'stack': 'dataStructures',
            'queue': 'dataStructures'
        };

        for (const [keyword, topic] of Object.entries(keywordMap)) {
            if (message.includes(keyword)) {
                return topic;
            }
        }

        return null;
    },

    explainTopic(topicKey, userMessage) {
        const knowledge = window.MENTORIX_KNOWLEDGE || {};
        const topic = knowledge[topicKey];

        if (!topic) {
            return "I couldn't find detailed information on that topic. Could you be more specific?";
        }

        // Detect preferred language
        let language = this.detectPreferredLanguage(userMessage);
        if (!language && this.currentContext?.language) {
            language = this.currentContext.language;
        }
        if (!language) {
            language = 'python'; // Default
        }

        // Build structured response following teaching template
        let response = `## ${topic.topic}\n\n`;

        // Simple Explanation
        response += `📖 **Explanation:**\n${topic.explanation}\n\n`;

        // Example
        const example = topic.examples?.[language.toLowerCase()] || Object.values(topic.examples)[0];
        if (example) {
            response += `💻 **Example (${language}):**\n\`\`\`${language}\n${example}\n\`\`\`\n\n`;
        }

        // Common Mistake
        if (topic.commonMistakes?.length > 0) {
            response += `⚠️ **Common Mistake:**\n${topic.commonMistakes[0]}\n\n`;
        }

        // Pro Tip
        if (topic.proTip) {
            response += `💡 **Pro Tip:**\n${topic.proTip}\n\n`;
        }

        response += `*Want more examples or a simpler explanation? Just ask!*`;

        return response;
    },

    detectPreferredLanguage(message) {
        const lower = message.toLowerCase();
        if (lower.includes(' c ') || lower.includes(' c?') || lower.includes('in c')) return 'c';
        if (lower.includes('python')) return 'python';
        if (lower.includes('java')) return 'java';
        if (lower.includes('javascript') || lower.includes(' js ')) return 'javascript';
        return null;
    },

    // =========================================
    // QUICK QUESTIONS
    // =========================================
    isQuickQuestion(message) {
        const quickPatterns = [
            'what is', 'what are', 'how do', 'how does', 'explain',
            'tell me about', 'can you explain', 'whats the difference',
            'why do', 'why does', 'when should', 'where is this used'
        ];
        return quickPatterns.some(pattern => message.includes(pattern));
    },

    handleQuickQuestion(message) {
        // Special case questions
        if (message.includes('difference between')) {
            return this.explainDifference(message);
        }

        if (message.includes('where') && message.includes('used')) {
            return this.explainUseCases(message);
        }

        if (message.includes('why') && (message.includes('matter') || message.includes('important'))) {
            return this.explainImportance(message);
        }

        // Default to topic explanation
        const topicMatch = this.matchTopic(message);
        if (topicMatch) {
            return this.explainTopic(topicMatch, message);
        }

        return this.generalHelp(message);
    },

    explainDifference(message) {
        // Common comparisons
        const comparisons = {
            '== ===': `**== vs ===**

• \`==\` (loose equality): Compares values, allows type conversion
   \`5 == "5"\` → true (string converted to number)

• \`===\` (strict equality): Compares values AND types
   \`5 === "5"\` → false (different types)

💡 **Pro Tip:** Always use \`===\` unless you specifically need type coercion. It prevents subtle bugs!`,

            'while for': `**While Loop vs For Loop**

• **For**: When you know how many iterations
   \`for (int i = 0; i < 10; i++)\` → Runs exactly 10 times

• **While**: When you don't know, just a condition
   \`while (userInput != "quit")\` → Runs until condition is false

💡 **Rule of thumb:** Count known? Use for. Condition-based? Use while.`,

            'array list': `**Array vs List**

• **Array** (C/Java): Fixed size, faster, same type only
   \`int arr[5];\` → Cannot grow

• **List** (Python): Dynamic size, flexible
   \`my_list = [1, 2, 3]\` → Can append/remove

💡 **Use arrays** when size is fixed. **Use lists** when you need flexibility.`
        };

        for (const [key, explanation] of Object.entries(comparisons)) {
            const words = key.split(' ');
            if (words.every(w => message.includes(w))) {
                return explanation;
            }
        }

        return "Could you be more specific about what two things you'd like me to compare?";
    },

    explainUseCases(message) {
        const topic = this.matchTopic(message);
        const useCases = {
            'pointers': "**Where Pointers are Used:**\n• Dynamic memory allocation\n• Passing large data efficiently\n• Building data structures (linked lists, trees)\n• System programming & hardware access",
            'loops': "**Where Loops are Used:**\n• Processing arrays/lists\n• Reading files line by line\n• User input validation\n• Game loops\n• Server request handling",
            'functions': "**Where Functions are Used:**\n• Reusing code instead of copy-pasting\n• Breaking complex problems into pieces\n• Creating libraries others can use\n• Testing individual components"
        };

        return useCases[topic] || "Every programming concept has real-world applications! Could you specify which concept you're asking about?";
    },

    explainImportance(message) {
        const topic = this.matchTopic(message);
        const importance = {
            'pointers': "Pointers give you direct memory control. Without them, you can't build efficient data structures, manage resources, or do systems programming.",
            'loops': "Loops automate repetition. Without them, you'd have to write the same code thousands of times to process data!",
            'functions': "Functions make code reusable and organized. Without them, every program would be one giant, unmaintainable mess.",
            'oop': "OOP models real-world entities naturally. It makes large codebases manageable and teams more productive."
        };

        return importance[topic] || "Every concept in programming exists to solve real problems and make your code better!";
    },

    // =========================================
    // CONTEXT-AWARE RESPONSE
    // =========================================
    contextAwareResponse(message) {
        const topic = this.currentContext.topic;
        const knowledge = window.MENTORIX_KNOWLEDGE?.[topic];

        if (!knowledge) {
            return this.generalHelp(message);
        }

        const lower = message.toLowerCase();

        // Simpler explanation requested
        if (lower.includes('simpler') || lower.includes('easier') || lower.includes("don't understand")) {
            return `Let me break down **${knowledge.topic}** more simply:\n\n${knowledge.explanation}\n\nThink of it like this: ${this.getAnalogy(topic)}\n\nDoes that help? What part is still confusing?`;
        }

        // Another example requested
        if (lower.includes('example') || lower.includes('show me')) {
            const lang = this.currentContext.language || 'python';
            const example = knowledge.examples?.[lang.toLowerCase()];
            return `Here's another example of **${knowledge.topic}**:\n\n\`\`\`${lang}\n${example}\n\`\`\`\n\nWant me to walk through it step by step?`;
        }

        // Why does it matter
        if (lower.includes('why') || lower.includes('matter') || lower.includes('need')) {
            return `**Why ${knowledge.topic} Matters:**\n\n${knowledge.topic} is fundamental because it's used everywhere in programming. ${knowledge.proTip}\n\nWould you like to see real-world applications?`;
        }

        return this.generalHelp(message);
    },

    getAnalogy(topic) {
        const analogies = {
            'variables': "Variables are like labeled jars in your kitchen. Each jar has a name and stores something inside.",
            'loops': "Loops are like a washing machine - they repeat the same cycle until the clothes are clean.",
            'functions': "Functions are like recipes - you write them once and use them whenever you need to cook that dish.",
            'arrays': "Arrays are like a train with numbered cars - each car (index) holds one passenger (value).",
            'pointers': "Pointers are like house addresses - they don't contain the house, just tell you where to find it.",
            'oop': "Classes are like blueprints for a house - you define the structure once, then build many houses from it."
        };
        return analogies[topic] || "Think about how this concept relates to organizing things in real life!";
    },

    // =========================================
    // GENERAL HELP FALLBACK
    // =========================================
    generalHelp(message) {
        const lower = message.toLowerCase();

        // Greeting
        if (lower.match(/^(hi|hello|hey|howdy)/)) {
            return `Hey there! 👋 I'm your Mentorix AI Mentor.

I can help you with:
• **Explaining concepts** - "What are pointers?"
• **Debugging code** - Paste your code and I'll analyze it
• **Understanding errors** - "What is a segmentation fault?"
• **Giving examples** - "Show me a loop in Python"

What would you like to learn today?`;
        }

        // Thank you
        if (lower.includes('thank')) {
            return "You're welcome! 🎉 Keep coding and don't hesitate to ask more questions. That's how we all learn!";
        }

        // Unable to understand
        return `I want to give you the most accurate explanation. Could you clarify your question?

Here are some things I can help with:
• Explain programming concepts (variables, loops, functions, etc.)
• Debug your code
• Explain compiler errors
• Give examples in C, Python, or Java

What would you like to know?`;
    },

    // =========================================
    // QUICK ACTIONS
    // =========================================
    handleQuickAction(action) {
        const actions = {
            'explain-simpler': "Can you explain this concept more simply?",
            'another-example': "Can you show me another example?",
            'why-matters': "Why does this concept matter?",
            'common-mistakes': "What are common mistakes to avoid?"
        };

        if (actions[action]) {
            document.getElementById('user-input').value = actions[action];
            this.handleUserMessage();
        }
    },

    // =========================================
    // WEAK TOPIC TRACKING
    // =========================================
    trackWeakTopic(topic) {
        this.weakTopics[topic] = (this.weakTopics[topic] || 0) + 1;
        localStorage.setItem('mentorix_weak_topics', JSON.stringify(this.weakTopics));

        // If struggling 3+ times, offer extra help
        if (this.weakTopics[topic] === 3) {
            this.offerExtraHelp(topic);
        }
    },

    loadWeakTopics() {
        const saved = localStorage.getItem('mentorix_weak_topics');
        this.weakTopics = saved ? JSON.parse(saved) : {};
    },

    offerExtraHelp(topic) {
        const message = `💡 I've noticed you've struggled with **${topic}** a few times. Would you like me to give you a focused mini-lesson on this concept?`;
        this.displayMessage(message, 'assistant');
    },

    // =========================================
    // UI HELPERS
    // =========================================
    displayMessage(content, role) {
        const container = document.getElementById('chat-messages');
        if (!container) return;

        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${role}`;

        if (role === 'assistant') {
            messageDiv.innerHTML = `
                <div class="avatar">🤖</div>
                <div class="content">${this.formatMarkdown(content)}</div>
            `;
        } else {
            messageDiv.innerHTML = `
                <div class="content">${this.escapeHtml(content)}</div>
                <div class="avatar">👤</div>
            `;
        }

        container.appendChild(messageDiv);
        container.scrollTop = container.scrollHeight;
    },

    formatMarkdown(text) {
        return text
            .replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre><code class="language-$1">$2</code></pre>')
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/`([^`]+)`/g, '<code>$1</code>')
            .replace(/\n/g, '<br>')
            .replace(/## (.*?)<br>/g, '<h3>$1</h3>')
            .replace(/• /g, '&bull; ');
    },

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    },

    showTyping() {
        const container = document.getElementById('chat-messages');
        const typing = document.createElement('div');
        typing.id = 'typing-indicator';
        typing.className = 'message assistant typing';
        typing.innerHTML = `
            <div class="avatar">🤖</div>
            <div class="content">
                <div class="typing-dots">
                    <span></span><span></span><span></span>
                </div>
            </div>
        `;
        container.appendChild(typing);
        container.scrollTop = container.scrollHeight;
    },

    hideTyping() {
        document.getElementById('typing-indicator')?.remove();
    },

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
};

// Initialize on load
document.addEventListener('DOMContentLoaded', () => MentorixAI.init());

// Export
window.MentorixAI = MentorixAI;
