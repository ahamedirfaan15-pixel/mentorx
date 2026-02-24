# Multi-Language Practice Problems - Setup Guide

## 🎯 Overview

Your Practice Problems system now supports **multiple programming languages** (Python & C) with a scalable architecture that makes adding more languages effortless!

---

## 🚀 Quick Start

### Step 1: Start the Backend Server

```bash
cd backend
npm install
npm start
```

The server will run on `http://localhost:3000`

⚠️ **IMPORTANT**: Don't forget to add your Judge0 API key in `backend/server.js`!

### Step 2: Open the Practice Page

Open `practice.html` in your browser. You should see:
- All problems listed
- Language selector in the code editor (Python/C)
- Professional UI with loading states

---

## ✨ Features Implemented

### 1. **Global Language System**
- ✅ Language selector dropdown at top of editor
- ✅ Switches between Python and C
- ✅ Default language: Python

### 2. **Code Preservation**
- ✅ User code is saved per problem per language during the session
- ✅ Switching languages doesn't erase your work
- ✅ Session-based storage (resets on page reload)

### 3. **Starter Code Templates**

**Python:**
```python
n = int(input())
# Your code here
print(result)
```

**C:**
```c
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    // Your code here
    return 0;
}
```

### 4. **Backend Execution Architecture**

```
Frontend (practice.html)
    ↓
Backend (Node.js + Express)
    ↓
Judge0 API
    ↓
Return Results
```

### 5. **Test Case Engine**
- ✅ Sends code + test inputs to Judge0
- ✅ Compares stdout vs expected output
- ✅ Returns structured results (passed/failed)
- ✅ Shows compile errors clearly

### 6. **Coin Logic (Preserved)**
- ✅ Coins awarded ONLY when ALL test cases pass
- ✅ Tracks solved problems in LocalStorage
- ✅ Prevents duplicate rewards
- ✅ "Already Solved" indicator

### 7. **Output Normalization**
- ✅ Trims whitespace
- ✅ Normalizes line breaks
- ✅ Backend handles comparison

### 8. **Execution  Limits**
- ✅ CPU time: 2 seconds
- ✅ Memory: 128MB
- ✅ Prevents infinite loops

### 9. **Professional UX**
- ✅ Loading spinner: "Executing your code..."
- ✅ Success animation with coin reward
- ✅ Error messages with troubleshooting hints
- ✅ Smooth language switching

---

## 📁 File Structure

```
student portal/
├── practice.html                  # Main practice page
├── style.css                      # Styles (includes language selector)
├── problems-multilang.js          # Problem definitions (Python & C)
├── practice-ui-multilang.js       # Multi-language UI logic
├── script.js                      # Core platform logic
└── backend/
    ├── server.js                  # Express server + Judge0 integration
    ├── package.json               # Dependencies
    └── README.md                  # Backend setup guide
```

---

## 🔧 Adding More Languages

### Step 1: Update Language IDs (backend/server.js)

```javascript
const LANGUAGE_IDS = {
    python: 71,
    c: 50,
    cpp: 54,        // Add C++
    java: 62,       // Add Java
    javascript: 63  // Add JavaScript
};
```

### Step 2: Add Language Config (problems-multilang.js)

```javascript
const LANGUAGE_CONFIG = {
    python: { name: 'Python', id: 71, extension: '.py' },
    c: { name: 'C', id: 50, extension: '.c' },
    cpp: { name: 'C++', id: 54, extension: '.cpp' },  // NEW
    java: { name: 'Java', id: 62, extension: '.java' } // NEW
};
```

### Step 3: Add Starter Code (problems-multilang.js)

```javascript
starterCode: {
    python: `...`,
    c: `...`,
    cpp: `#include <iostream>\nusing namespace std;\n\nint main() {\n    // Your code\n    return 0;\n}`,
    java: `import java.util.*;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Your code\n    }\n}`
}
```

### Step 4: Update HTML Selector (practice.html)

```html
<select id="language-select" class="language-select" onchange="PracticeUI.switchLanguage(this.value)">
    <option value="python">Python</option>
    <option value="c">C</option>
    <option value="cpp">C++</option>
    <option value="java">Java</option>
</select>
```

**That's it!** The system is fully scalable. No need to rewrite anything!

---

## 🧪 Testing

### Test Problem: Factorial (ID: 2)

**Python Solution:**
```python
n = int(input())

def factorial(n):
    if n == 0 or n == 1:
        return 1
    result = 1
    for i in range(2, n + 1):
        result *= i
    return result

print(factorial(n))
```

**C Solution:**
```c
#include <stdio.h>

int factorial(int n) {
    if (n == 0 || n == 1) return 1;
    int result = 1;
    for (int i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

int main() {
    int n;
    scanf("%d", &n);
    printf("%d\n", factorial(n));
    return 0;
}
```

Both should pass all test cases and award 1 coin!

---

## 🐛 Troubleshooting

### "Execution Error" Message
- **Cause**: Backend server not running
- **Fix**: Run `npm start` in the `backend/` folder

### "Server error" or 500 Status
- **Cause**: Invalid API key or Judge0 API down
- **Fix**: Check your RapidAPI key in `server.js`

### Code Not Switching
- **Cause**: JavaScript error
- **Fix**: Open browser console (F12) and check for errors

### Test Cases Always Failing
- **Cause**: Output format mismatch
- **Fix**: Ensure your code prints EXACTLY the expected output (no extra text)

---

## 🌟 What Makes This Scalable?

### 1. **Centralized Problem Structure**
```javascript
{
    id: 1,
    title: "Problem Name",
    starterCode: {
        python: "...",
        c: "...",
        // Easy to add more!
    }
}
```

### 2. **Reusable Execution Engine**
- One backend handles ALL languages
- Just provide `language` and `code`
- Judge0 does the heavy lifting

### 3. **Clean Separation of Concerns**
-** Problems**: `problems-multilang.js`
- **UI Logic**: `practice-ui-multilang.js`
- **Execution**: `backend/server.js`

### 4. **No Hardcoded Language Behavior**
- Language-specific logic is in config objects
- Adding languages = updating config (not rewriting code)

---

## 🎓 For Judges

This architecture demonstrates:
- ✅ Professional backend integration
- ✅ Real code compilation (not browser eval)
- ✅ Scalable, production-ready design
- ✅ Proper error handling
- ✅ State management
- ✅ Clean code organization

This is **not** a student demo—it's a real coding judge platform!

---

## 📝 Notes

- Free Judge0 API tier: 500 requests/month
- Each "Run Code" consumes 1 request per test case
- Consider caching for production
- Backend can be deployed to Heroku/Railway/Render

---

**Happy Coding! 🚀**
