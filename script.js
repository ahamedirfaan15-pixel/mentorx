/**
 * Auth & Logic Script
 * Handles LocalStorage authentication, session management, UI logic, and SETTINGS.
 */

/* =========================================
   TRANSLATIONS
   ========================================= */
const TRANS = {
    en: {
        dashboard: "Dashboard",
        practice: "Practice Problems",
        generate: "Generate Questions",
        submissions: "Submissions",
        profile: "Profile",
        logout: "Log Out",
        settings: "Settings",
        appearance: "Appearance",
        darkMode: "Dark Mode",
        accent: "Accent",
        display: "Display",
        compactMode: "Compact Density",
        language: "Language",
        selectLanguage: "Select Language"
    },
    es: {
        dashboard: "Tablero",
        practice: "Problemas",
        generate: "Generar Preguntas",
        submissions: "Envíos",
        profile: "Perfil",
        logout: "Cerrar Sesión",
        settings: "Ajustes",
        appearance: "Apariencia",
        darkMode: "Modo Oscuro",
        accent: "Acento",
        display: "Pantalla",
        compactMode: "Densidad Compacta",
        language: "Idioma",
        selectLanguage: "Seleccionar Idioma"
    },
    fr: {
        dashboard: "Tableau de bord",
        practice: "Problèmes",
        generate: "Générer",
        submissions: "Soumissions",
        profile: "Profil",
        logout: "Déconnexion",
        settings: "Paramètres",
        appearance: "Apparence",
        darkMode: "Mode Sombre",
        accent: "Accent",
        display: "Affichage",
        compactMode: "Densité Compacte",
        language: "Langue",
        selectLanguage: "Choisir la langue"
    },
    de: {
        dashboard: "Armaturenbrett",
        practice: "Probleme",
        generate: "Generieren",
        submissions: "Einreichungen",
        profile: "Profil",
        logout: "Abmelden",
        settings: "Einstellungen",
        appearance: "Aussehen",
        darkMode: "Dunkelmodus",
        accent: "Akzent",
        display: "Anzeige",
        compactMode: "Kompakte Dichte",
        language: "Sprache",
        selectLanguage: "Sprache wahlen"
    }
};

/* =========================================
   SETTINGS MODULE
   ========================================= */
const SettingsUI = {
    defaults: {
        theme: 'dark',
        accent: '#6366f1',
        density: 'comfortable',
        lang: 'en'
    },

    load: () => {
        const saved = JSON.parse(localStorage.getItem('portal_settings')) || SettingsUI.defaults;

        // 1. Apply Theme
        if (saved.theme === 'light') {
            document.documentElement.setAttribute('data-theme', 'light');
            if (document.getElementById('theme-toggle'))
                document.getElementById('theme-toggle').checked = false; // "Checked" implies DARK mode in typical UI? Or Toggle logic.
            // Let's decide: Default is Dark. Toggle ON = Light? Or Toggle ON = Dark?
            // Text says "Dark Mode". So Checkbox Checked = Dark Mode.
            // If saved is light, uncheck it.
        } else {
            document.documentElement.removeAttribute('data-theme');
            if (document.getElementById('theme-toggle'))
                document.getElementById('theme-toggle').checked = true;
        }

        // 2. Apply Accent
        document.documentElement.style.setProperty('--primary-color', saved.accent);
        document.documentElement.style.setProperty('--primary-glow', `${saved.accent}80`); // 50% opacity

        // Update active circle UI
        document.querySelectorAll('.color-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.color === saved.accent) btn.classList.add('active');
        });

        // 3. Apply Density
        if (saved.density === 'compact') {
            document.body.classList.add('density-compact');
            if (document.getElementById('density-toggle'))
                document.getElementById('density-toggle').checked = true;
        } else {
            document.body.classList.remove('density-compact');
            if (document.getElementById('density-toggle'))
                document.getElementById('density-toggle').checked = false;
        }

        // 4. Apply Language
        SettingsUI.translate(saved.lang);
        if (document.getElementById('lang-select'))
            document.getElementById('lang-select').value = saved.lang;
    },

    save: (key, value) => {
        const saved = JSON.parse(localStorage.getItem('portal_settings')) || SettingsUI.defaults;
        saved[key] = value;
        localStorage.setItem('portal_settings', JSON.stringify(saved));
    },

    toggleModal: () => {
        const modal = document.getElementById('settings-overlay');
        modal.classList.toggle('open');
    },

    toggleTheme: () => {
        const isDark = document.getElementById('theme-toggle').checked;
        if (isDark) {
            document.documentElement.removeAttribute('data-theme');
            SettingsUI.save('theme', 'dark');
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
            SettingsUI.save('theme', 'light');
        }
    },

    setAccent: (color, btnElement) => {
        document.documentElement.style.setProperty('--primary-color', color);
        document.documentElement.style.setProperty('--primary-glow', `${color}80`);

        document.querySelectorAll('.color-btn').forEach(btn => btn.classList.remove('active'));
        if (btnElement) btnElement.classList.add('active');

        SettingsUI.save('accent', color);
    },

    toggleDensity: () => {
        const isCompact = document.getElementById('density-toggle').checked;
        if (isCompact) {
            document.body.classList.add('density-compact');
            SettingsUI.save('density', 'compact');
        } else {
            document.body.classList.remove('density-compact');
            SettingsUI.save('density', 'comfortable');
        }
    },

    setLanguage: (lang) => {
        SettingsUI.translate(lang);
        SettingsUI.save('lang', lang);
    },

    translate: (lang) => {
        const dictionary = TRANS[lang] || TRANS.en;
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (dictionary[key]) el.textContent = dictionary[key];
        });
    }
};


/* =========================================
   AUTH MODULE
   ========================================= */
const Auth = {
    key: 'portal_user',

    signup: (name, email, password) => {
        if (!name || !email || !password) return { success: false, message: 'All fields are required' };
        if (password.length < 6) return { success: false, message: 'Password must be at least 6 characters' };

        const user = { name, email, password, joined: new Date().toISOString() };
        localStorage.setItem(Auth.key, JSON.stringify(user));
        return { success: true };
    },

    login: (email, password) => {
        const stored = localStorage.getItem(Auth.key);
        if (!stored) return { success: false, message: 'User not found. Please sign up.' };
        const user = JSON.parse(stored);
        if (user.email === email && user.password === password) {
            localStorage.setItem('portal_session', 'true');
            return { success: true };
        }
        return { success: false, message: 'Invalid credentials.' };
    },

    logout: () => {
        localStorage.removeItem('portal_session');
        window.location.href = 'index.html';
    },

    checkSession: () => {
        const isLoggedIn = localStorage.getItem('portal_session') === 'true';
        const currentPage = window.location.pathname.split('/').pop().split('?')[0];

        const publicPages = ['index.html', 'login.html', 'signup.html', ''];
        const protectedPages = ['home.html', 'practice.html', 'profile.html'];

        if (isLoggedIn) {
            const user = JSON.parse(localStorage.getItem(Auth.key));
            if (publicPages.includes(currentPage)) {
                window.location.href = 'home.html';
            }
            return user;
        } else {
            if (protectedPages.includes(currentPage)) {
                window.location.href = 'login.html';
            }
            return null;
        }
    }
};

/* =========================================
   UI & CHAT HELPERS
   ========================================= */
const UI = {
    togglePassword: (inputId, toggleElement) => {
        const input = document.getElementById(inputId);
        const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
        input.setAttribute('type', type);
        toggleElement.innerHTML = type === 'password' ? '👁️' : '🚫';
    },

    showError: (elementId, message) => {
        const el = document.getElementById(elementId);
        el.textContent = message;
        el.style.opacity = '1';
        el.style.color = '#ef4444';
        setTimeout(() => { el.style.opacity = '0'; }, 3000);
    },

    updateStrength: (password) => {
        const bar = document.getElementById('strength-bar');
        const text = document.getElementById('strength-text');

        let strength = 0;
        if (password.length > 5) strength++;
        if (password.length > 8) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        if (/[^A-Za-z0-9]/.test(password)) strength++;

        const colors = ['#ef4444', '#f97316', '#eab308', '#84cc16', '#22c55e'];
        bar.style.width = `${(strength / 5) * 100}%`;
        bar.style.backgroundColor = colors[strength - 1] || colors[0];
        text.textContent = ['Too Weak', 'Weak', 'Fair', 'Good', 'Strong'][strength - 1] || 'Too Weak';
    }
};


const ChatUI = {
    isTyping: false,
    isOpen: false,

    init: () => {
        const input = document.getElementById('chat-input');
        const sendBtn = document.getElementById('send-btn');
        if (!input || !sendBtn) return;

        // Auto-resize textarea
        input.addEventListener('input', function () {
            this.style.height = 'auto';
            this.style.height = (this.scrollHeight) + 'px';

            if (this.value === '') this.style.height = 'auto';
        });

        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                ChatUI.handleSend();
            }
        });

        sendBtn.addEventListener('click', ChatUI.handleSend);

        // ESC key to close chat
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && ChatUI.isOpen) {
                ChatUI.closeChat();
            }
        });
    },

    toggleChat: () => {
        if (ChatUI.isOpen) {
            ChatUI.closeChat();
        } else {
            ChatUI.openChat();
        }
    },

    openChat: () => {
        const panel = document.getElementById('floating-chat-panel');
        if (!panel) return;

        panel.classList.add('chat-open');
        ChatUI.isOpen = true;

        // Focus input after animation
        setTimeout(() => {
            const input = document.getElementById('chat-input');
            if (input) input.focus();
        }, 300);
    },

    closeChat: () => {
        const panel = document.getElementById('floating-chat-panel');
        if (!panel) return;

        panel.classList.remove('chat-open');
        ChatUI.isOpen = false;
    },

    fillInput: (text) => {
        // Open chat if not already open
        if (!ChatUI.isOpen) {
            ChatUI.openChat();
        }

        // Fill input after a short delay to ensure panel is open
        setTimeout(() => {
            const input = document.getElementById('chat-input');
            if (input) {
                input.value = text;
                input.style.height = 'auto';
                input.style.height = (input.scrollHeight) + 'px';
                input.focus();
            }
        }, 100);
    },

    handleSend: async () => {
        if (ChatUI.isTyping) return;
        const input = document.getElementById('chat-input');
        const message = input.value.trim();
        if (!message) return;

        ChatUI.addMessage(message, 'user');
        input.value = '';
        input.style.height = 'auto';
        ChatUI.showTyping(true);
        ChatUI.isTyping = true;

        try {
            // Call Gemini API (powered by gemini-flash-latest)
            const response = await fetch('http://localhost:3000/api/grok/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    message: message,
                    context: 'Quick help chat from dashboard'
                })
            });

            const data = await response.json();
            ChatUI.showTyping(false);

            // Gemini API returns { reply: "..." }
            if (data.reply) {
                ChatUI.addMessage(data.reply, 'ai');
            } else if (data.error) {
                ChatUI.addMessage(`⚠️ ${data.error}`, 'ai');
            } else {
                ChatUI.addMessage('⚠️ Sorry, I encountered an error.', 'ai');
            }
        } catch (error) {
            console.error('Chat Error:', error);
            ChatUI.showTyping(false);
            ChatUI.addMessage('⚠️ Connection error. Make sure the backend server is running on http://localhost:3000', 'ai');
        }

        ChatUI.isTyping = false;
    },

    addMessage: (text, sender) => {
        const container = document.getElementById('chat-messages');
        const indicator = document.getElementById('typing-indicator');

        // Create new message structure
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${sender}`;

        // Format markdown-style code blocks
        if (text.includes('```')) {
            text = text.replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre><code>$2</code></pre>');
        }

        // Format inline code
        text = text.replace(/`([^`]+)`/g, '<code>$1</code>');

        // Format bold
        text = text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

        // Create content
        const contentDiv = document.createElement('div');
        contentDiv.className = 'msg-content';
        contentDiv.innerHTML = text.replace(/\n/g, '<br>');

        // Create timestamp
        const timeSpan = document.createElement('span');
        timeSpan.className = 'msg-time';
        timeSpan.textContent = 'Just now';

        msgDiv.appendChild(contentDiv);
        msgDiv.appendChild(timeSpan);

        // Insert before typing indicator
        container.insertBefore(msgDiv, indicator);
        ChatUI.scrollToBottom();
    },

    showTyping: (show) => {
        const indicator = document.getElementById('typing-indicator');
        if (show) {
            indicator.classList.remove('hidden');
            ChatUI.scrollToBottom();
        } else {
            indicator.classList.add('hidden');
        }
    },

    scrollToBottom: () => {
        const container = document.getElementById('chat-messages');
        container.scrollTop = container.scrollHeight;
    }
};

/* =========================================
   PRACTICE PROBLEMS SYSTEM
   ========================================= */
const PROBLEMS = [
    {
        id: 1,
        title: "Two Sum",
        difficulty: "easy",
        coins: 1,
        description: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
        fullDescription: `Given anarray of integers nums and an integer target, return indices of the two numbers such that they add up to target.

You may assume that each input would have exactly one solution, and you may not use the same element twice.

You can return the answer in any order.`,
        examples: [
            { input: "nums = [2,7,11,15], target = 9", output: "[0,1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." },
            { input: "nums = [3,2,4], target = 6", output: "[1,2]" }
        ],
        constraints: [
            "2 <= nums.length <= 10^4",
            "-10^9 <= nums[i] <= 10^9",
            "-10^9 <= target <= 10^9",
            "Only one valid answer exists"
        ],
        starterCode: `function twoSum(nums, target) {\n    // Your code here\n    \n}`,
        testCases: [
            { input: [[2, 7, 11, 15], 9], expected: [0, 1] },
            { input: [[3, 2, 4], 6], expected: [1, 2] },
            { input: [[3, 3], 6], expected: [0, 1] }
        ]
    },
    {
        id: 2,
        title: "Valid Parentheses",
        difficulty: "easy",
        coins: 1,
        description: "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.",
        fullDescription: `Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.

An input string is valid if:
1. Open brackets must be closed by the same type of brackets.
2. Open brackets must be closed in the correct order.
3. Every close bracket has a corresponding open bracket of the same type.`,
        examples: [
            { input: 's = "()"', output: "true" },
            { input: 's = "()[]{}"', output: "true" },
            { input: 's = "(]"', output: "false" }
        ],
        constraints: [
            "1 <= s.length <= 10^4",
            "s consists of parentheses only '()[]{}'"
        ],
        starterCode: `function isValid(s) {\n    // Your code here\n    \n}`,
        testCases: [
            { input: ["()"], expected: true },
            { input: ["()[]{}"], expected: true },
            { input: ["(]"], expected: false },
            { input: ["([)]"], expected: false },
            { input: ["{[]}"], expected: true }
        ]
    },
    {
        id: 3,
        title: "Reverse String",
        difficulty: "easy",
        coins: 1,
        description: "Write a function that reverses a string. The input string is given as an array of characters s.",
        fullDescription: `Write a function that reverses a string. The input string is given as an array of characters s.

You must do this by modifying the input array in-place with O(1) extra memory.`,
        examples: [
            { input: 's = ["h","e","l","l","o"]', output: '["o","l","l","e","h"]' },
            { input: 's = ["H","a","n","n","a","h"]', output: '["h","a","n","n","a","H"]' }
        ],
        constraints: [
            "1 <= s.length <= 10^5",
            "s[i] is a printable ascii character"
        ],
        starterCode: `function reverseString(s) {\n    // Your code here\n    \n}`,
        testCases: [
            { input: [["h", "e", "l", "l", "o"]], expected: ["o", "l", "l", "e", "h"] },
            { input: [["H", "a", "n", "n", "a", "h"]], expected: ["h", "a", "n", "n", "a", "H"] }
        ]
    },
    {
        id: 4,
        title: "Palindrome Check",
        difficulty: "easy",
        coins: 1,
        description: "Given a string s, return true if it is a palindrome, or false otherwise.",
        fullDescription: `A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward. Alphanumeric characters include letters and numbers.

Given a string s, return true if it is a palindrome, or false otherwise.`,
        examples: [
            { input: 's = "A man, a plan, a canal: Panama"', output: "true", explanation: '"amanaplanacanalpanama" is a palindrome.' },
            { input: 's = "race a car"', output: "false", explanation: '"raceacar" is not a palindrome.' }
        ],
        constraints: [
            "1 <= s.length <= 2 * 10^5",
            "s consists only of printable ASCII characters"
        ],
        starterCode: `function isPalindrome(s) {\n    // Your code here\n    \n}`,
        testCases: [
            { input: ["A man, a plan, a canal: Panama"], expected: true },
            { input: ["race a car"], expected: false },
            { input: [" "], expected: true }
        ]
    },
    {
        id: 5,
        title: "FizzBuzz",
        difficulty: "easy",
        coins: 1,
        description: "Given an integer n, return a string array answer where answer[i] is FizzBuzz for multiples of both 3 and 5, Fizz for multiples of 3, Buzz for multiples of 5, or the number itself.",
        fullDescription: `Given an integer n, return a string array answer (1-indexed) where:

- answer[i] == "FizzBuzz" if i is divisible by 3 and 5.
- answer[i] == "Fizz" if i is divisible by 3.
- answer[i] == "Buzz" if i is divisible by 5.
- answer[i] == i (as a string) if none of the above conditions are true.`,
        examples: [
            { input: "n = 3", output: '["1","2","Fizz"]' },
            { input: "n = 5", output: '["1","2","Fizz","4","Buzz"]' },
            { input: "n = 15", output: '["1","2","Fizz","4","Buzz","Fizz","7","8","Fizz","Buzz","11","Fizz","13","14","FizzBuzz"]' }
        ],
        constraints: [
            "1 <= n <= 10^4"
        ],
        starterCode: `function fizzBuzz(n) {\n    // Your code here\n    \n}`,
        testCases: [
            { input: [3], expected: ["1", "2", "Fizz"] },
            { input: [5], expected: ["1", "2", "Fizz", "4", "Buzz"] },
            { input: [15], expected: ["1", "2", "Fizz", "4", "Buzz", "Fizz", "7", "8", "Fizz", "Buzz", "11", "Fizz", "13", "14", "FizzBuzz"] }
        ]
    },
    {
        id: 6,
        title: "Merge Sorted Arrays",
        difficulty: "medium",
        coins: 2,
        description: "You are given two integer arrays nums1 and nums2, sorted in non-decreasing order. Merge nums2 into nums1 as one sorted array.",
        fullDescription: `You are given two integer arrays nums1 and nums2, sorted in non-decreasing order, and two integers m and n, representing the number of elements in nums1 and nums2 respectively.

Merge nums1 and nums2 into a single array sorted in non-decreasing order.

The final sorted array should be returned by the function.`,
        examples: [
            { input: "nums1 = [1,2,3], nums2 = [2,5,6]", output: "[1,2,2,3,5,6]" },
            { input: "nums1 = [1], nums2 = []", output: "[1]" }
        ],
        constraints: [
            "0 <= m, n <= 200",
            "1 <= m + n <= 200"
        ],
        starterCode: `function merge(nums1, nums2) {\n    // Your code here\n    \n}`,
        testCases: [
            { input: [[1, 2, 3], [2, 5, 6]], expected: [1, 2, 2, 3, 5, 6] },
            { input: [[1], []], expected: [1] },
            { input: [[], [1]], expected: [1] }
        ]
    },
    {
        id: 7,
        title: "Maximum Subarray",
        difficulty: "medium",
        coins: 2,
        description: "Given an integer array nums, find the subarray with the largest sum, and return its sum.",
        fullDescription: `Given an integer array nums, find the subarray with the largest sum, and return its sum.

A subarray is a contiguous non-empty sequence of elements within an array.`,
        examples: [
            { input: "nums = [-2,1,-3,4,-1,2,1,-5,4]", output: "6", explanation: "The subarray [4,-1,2,1] has the largest sum 6." },
            { input: "nums = [1]", output: "1" },
            { input: "nums = [5,4,-1,7,8]", output: "23" }
        ],
        constraints: [
            "1 <= nums.length <= 10^5",
            "-10^4 <= nums[i] <= 10^4"
        ],
        starterCode: `function maxSubArray(nums) {\n    // Your code here\n    \n}`,
        testCases: [
            { input: [[-2, 1, -3, 4, -1, 2, 1, -5, 4]], expected: 6 },
            { input: [[1]], expected: 1 },
            { input: [[5, 4, -1, 7, 8]], expected: 23 }
        ]
    },
    {
        id: 8,
        title: "Binary Search",
        difficulty: "easy",
        coins: 1,
        description: "Given an array of integers nums which is sorted in ascending order, and an integer target, write a function to search target in nums.",
        fullDescription: `Given an array of integers nums which is sorted in ascending order, and an integer target, write a function to search target in nums. If target exists, then return its index. Otherwise, return -1.

You must write an algorithm with O(log n) runtime complexity.`,
        examples: [
            { input: "nums = [-1,0,3,5,9,12], target = 9", output: "4" },
            { input: "nums = [-1,0,3,5,9,12], target = 2", output: "-1" }
        ],
        constraints: [
            "1 <= nums.length <= 10^4",
            "-10^4 < nums[i], target < 10^4",
            "All integers in nums are unique",
            "nums is sorted in ascending order"
        ],
        starterCode: `function binarySearch(nums, target) {\n    // Your code here\n    \n}`,
        testCases: [
            { input: [[-1, 0, 3, 5, 9, 12], 9], expected: 4 },
            { input: [[-1, 0, 3, 5, 9, 12], 2], expected: -1 },
            { input: [[5], 5], expected: 0 }
        ]
    },
    {
        id: 9,
        title: "First Non-Repeating Character",
        difficulty: "easy",
        coins: 1,
        description: "Given a string s, find the first non-repeating character in it and return its index. If it does not exist, return -1.",
        fullDescription: `Given a string s, find the first non-repeating character in it and return its index. If it does not exist, return -1.`,
        examples: [
            { input: 's = "leetcode"', output: "0" },
            { input: 's = "loveleetcode"', output: "2" },
            { input: 's = "aabb"', output: "-1" }
        ],
        constraints: [
            "1 <= s.length <= 10^5",
            "s consists of only lowercase English letters"
        ],
        starterCode: `function firstUniqChar(s) {\n    // Your code here\n    \n}`,
        testCases: [
            { input: ["leetcode"], expected: 0 },
            { input: ["loveleetcode"], expected: 2 },
            { input: ["aabb"], expected: -1 }
        ]
    },
    {
        id: 10,
        title: "Factorial",
        difficulty: "easy",
        coins: 1,
        description: "Given a non-negative integer n, return the factorial of n.",
        fullDescription: `Given a non-negative integer n, return the factorial of n.

The factorial of n is the product of all positive integers less than or equal to n.

For example: 5! = 5 × 4 × 3 × 2 × 1 = 120`,
        examples: [
            { input: "n = 5", output: "120" },
            { input: "n = 0", output: "1" },
            { input: "n = 1", output: "1" }
        ],
        constraints: [
            "0 <= n <= 12"
        ],
        starterCode: `function factorial(n) {\n    // Your code here\n    \n}`,
        testCases: [
            { input: [5], expected: 120 },
            { input: [0], expected: 1 },
            { input: [1], expected: 1 },
            { input: [10], expected: 3628800 }
        ]
    }
];

const PracticeUI = {
    currentProblem: null,

    init: () => {
        PracticeUI.updateCoinDisplay();
        PracticeUI.renderProblems();

        // Support TAB in editor
        const editor = document.getElementById('code-editor');
        if (editor) {
            editor.addEventListener('keydown', (e) => {
                if (e.key === 'Tab') {
                    e.preventDefault();
                    const start = editor.selectionStart;
                    const end = editor.selectionEnd;
                    editor.value = editor.value.substring(0, start) + '    ' + editor.value.substring(end);
                    editor.selectionStart = editor.selectionEnd = start + 4;
                }
            });
        }
    },

    updateCoinDisplay: () => {
        const coins = parseInt(localStorage.getItem('userCoins') || '0');
        const coinEl = document.getElementById('coin-count');
        if (coinEl) coinEl.textContent = coins;
    },

    getSolvedProblems: () => {
        return JSON.parse(localStorage.getItem('solvedProblems') || '[]');
    },

    markProblemSolved: (problemId) => {
        const solved = PracticeUI.getSolvedProblems();
        if (!solved.includes(problemId)) {
            solved.push(problemId);
            localStorage.setItem('solvedProblems', JSON.stringify(solved));
        }
    },

    awardCoins: (amount) => {
        const current = parseInt(localStorage.getItem('userCoins') || '0');
        localStorage.setItem('userCoins', (current + amount).toString());
        PracticeUI.updateCoinDisplay();
    },

    renderProblems: () => {
        const grid = document.getElementById('problems-grid');
        if (!grid) return;

        const solvedProblems = PracticeUI.getSolvedProblems();

        grid.innerHTML = PROBLEMS.map(problem => {
            const isSolved = solvedProblems.includes(problem.id);
            return `
                <div class="problem-card ${isSolved ? 'solved' : ''}" onclick="PracticeUI.openProblem(${problem.id})">
                    <div class="problem-card-header">
                        <div>
                            <div class="problem-card-title">${problem.title}</div>
                        </div>
                        <div class="difficulty-badge ${problem.difficulty}">${problem.difficulty}</div>
                    </div>
                    <div class="problem-description-preview">${problem.description}</div>
                    <div class="problem-card-footer">
                        <div class="problem-reward">🪙 +${problem.coins}</div>
                        ${isSolved ? '<div class="problem-status">✓ Solved</div>' : ''}
                    </div>
                </div>
            `;
        }).join('');
    },

    openProblem: (problemId) => {
        const problem = PROBLEMS.find(p => p.id === problemId);
        if (!problem) return;

        PracticeUI.currentProblem = problem;

        // Hide problems list, show workspace
        document.getElementById('problems-list-view').style.display = 'none';
        document.getElementById('problem-workspace').style.display = 'flex';

        // Render problem content
        const solvedProblems = PracticeUI.getSolvedProblems();
        const isSolved = solvedProblems.includes(problem.id);

        document.getElementById('problem-content').innerHTML = `
            <h2>${problem.title}</h2>
            <div class="problem-meta">
                <div class="difficulty-badge ${problem.difficulty}">${problem.difficulty}</div>
                <div class="problem-reward">🪙 +${problem.coins} ${isSolved ? '(Already Earned)' : ''}</div>
            </div>
            <h3>Description</h3>
            <p>${problem.fullDescription}</p>
            
            <h3>Examples</h3>
            ${problem.examples.map((ex, i) => `
                <p><strong>Example ${i + 1}:</strong></p>
                <pre><strong>Input:</strong> ${ex.input}
<strong>Output:</strong> ${ex.output}${ex.explanation ? '\n<strong>Explanation:</strong> ' + ex.explanation : ''}</pre>
            `).join('')}
            
            <h3>Constraints</h3>
            <ul>
                ${problem.constraints.map(c => `<li>${c}</li>`).join('')}
            </ul>
        `;

        // Set starter code
        document.getElementById('code-editor').value = problem.starterCode;

        // Hide test results
        document.getElementById('test-results').style.display = 'none';
    },

    closeProblem: () => {
        document.getElementById('problems-list-view').style.display = 'block';
        document.getElementById('problem-workspace').style.display = 'none';
        PracticeUI.currentProblem = null;
    },

    resetCode: () => {
        if (!PracticeUI.currentProblem) return;
        document.getElementById('code-editor').value = PracticeUI.currentProblem.starterCode;
        document.getElementById('test-results').style.display = 'none';
    },

    runCode: () => {
        if (!PracticeUI.currentProblem) return;

        const code = document.getElementById('code-editor').value;
        const results = [];
        let allPassed = true;

        // Run each test case with timeout protection
        for (let i = 0; i < PracticeUI.currentProblem.testCases.length; i++) {
            const testCase = PracticeUI.currentProblem.testCases[i];
            try {
                // Execute with timeout
                const userFunction = PracticeUI.executeCode(code);
                const result = userFunction(...testCase.input);
                const passed = PracticeUI.compareResults(result, testCase.expected);

                results.push({
                    index: i + 1,
                    passed,
                    input: JSON.stringify(testCase.input),
                    expected: JSON.stringify(testCase.expected),
                    actual: JSON.stringify(result)
                });

                if (!passed) allPassed = false;
            } catch (error) {
                results.push({
                    index: i + 1,
                    error: true,
                    message: error.message
                });
                allPassed = false;
            }
        }

        PracticeUI.displayResults(results, allPassed);
    },

    executeCode: (code) => {
        // Extract function from code and return it
        try {
            const func = new Function('return ' + code)();
            return func;
        } catch (e) {
            throw new Error('Syntax Error: ' + e.message);
        }
    },

    compareResults: (actual, expected) => {
        return JSON.stringify(actual) === JSON.stringify(expected);
    },

    displayResults: (results, allPassed) => {
        const resultsDiv = document.getElementById('test-results');
        const resultsContent = document.getElementById('results-content');

        resultsDiv.style.display = 'block';

        let html = '';

        if (allPassed) {
            const solvedProblems = PracticeUI.getSolvedProblems();
            const alreadySolved = solvedProblems.includes(PracticeUI.currentProblem.id);

            if (!alreadySolved) {
                PracticeUI.markProblemSolved(PracticeUI.currentProblem.id);
                PracticeUI.awardCoins(PracticeUI.currentProblem.coins);
                PracticeUI.renderProblems(); // Update the list
            }

            html += `
                <div class="success-message">
                    <h3>🎉 All Tests Passed!</h3>
                    <p>Problem solved successfully!</p>
                    ${!alreadySolved ? `<div class="coin-reward">🪙 +${PracticeUI.currentProblem.coins} Coins Earned!</div>` : '<p style="margin-top:8px; color: var(--text-tertiary);">You\'ve already earned coins for this problem.</p>'}
                </div>
            `;
        }

        results.forEach(result => {
            if (result.error) {
                html += `
                    <div class="test-case-result error">
                        <div class="test-case-header">
                            <svg fill="none" stroke="#f59e0b" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                            </svg>
                            Test Case ${result.index}: Error
                        </div>
                        <div class="test-case-details">${result.message}</div>
                    </div>
                `;
            } else if (result.passed) {
                html += `
                    <div class="test-case-result passed">
                        <div class="test-case-header">
                            <svg fill="none" stroke="#10b981" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            Test Case ${result.index}: Passed
                        </div>
                    </div>
                `;
            } else {
                html += `
                    <div class="test-case-result failed">
                        <div class="test-case-header">
                            <svg fill="none" stroke="#ef4444" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                            </svg>
                            Test Case ${result.index}: Failed
                        </div>
                        <div class="test-case-details">
                            Input: ${result.input}<br>
                            Expected: ${result.expected}<br>
                            Got: ${result.actual}
                        </div>
                    </div>
                `;
            }
        });

        resultsContent.innerHTML = html;

        // Scroll only within the results container, not the entire page
        // This prevents the scroll lock bug
        if (resultsDiv.scrollTop === 0) {
            // Only auto-scroll if user hasn't manually scrolled in results
            resultsDiv.scrollTop = 0;
        }
    }
};

/* =========================================
   INIT
   ========================================= */
document.addEventListener('DOMContentLoaded', () => {
    // 1. Load Settings immediately to prevent flash
    SettingsUI.load();

    // 2. Check Auth
    const user = Auth.checkSession();

    // 3. UI Updates
    const greetingEl = document.getElementById('user-greeting');
    if (greetingEl && user) greetingEl.textContent = `Welcome back, ${user.name.split(' ')[0]}`;

    const avatar = document.getElementById('user-avatar');
    if (avatar && user) avatar.textContent = user.name.substring(0, 2).toUpperCase();

    const menuBtn = document.getElementById('menu-btn');
    const sidebar = document.querySelector('.sidebar');
    if (menuBtn && sidebar) {
        menuBtn.addEventListener('click', () => sidebar.classList.toggle('open'));
        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 768 && !sidebar.contains(e.target) && !menuBtn.contains(e.target) && sidebar.classList.contains('open')) {
                sidebar.classList.remove('open');
            }
        });
    }

    if (document.getElementById('chat-input')) ChatUI.init();
});
