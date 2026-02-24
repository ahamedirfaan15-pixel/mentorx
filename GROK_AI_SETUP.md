# 🤖 Grok AI Integration - Setup Guide

## ✅ What's Been Integrated

I've successfully integrated **X.AI's Grok AI** into your Mentorix platform in **two places**:

1. **✅ Dashboard Chatbot** (`home.html`) - Floating chat button
2. **✅ AI Assistant Page** (`ai-assistant.html`) - Full-screen AI chat

---

## 🚀 How to Enable Grok AI

### **Step 1: Get X.AI API Key**

1. Go to [https://x.ai](https://x.ai)
2. Sign up / Log in
3. Navigate to API section
4. Generate your API key

### **Step 2: Configure the API Key**

Open `backend/.env` and replace the placeholder:

```env
# Replace this line:
XAI_API_KEY=YOUR_XAI_API_KEY_HERE

# With your actual key:
XAI_API_KEY=xai-abc123youractualkey456
```

### **Step 3: Restart the Backend Server**

The backend server needs to be restarted to load the new API key:

```bash
cd backend
npm start
```

---

## 🎯 Features

### **1. Dashboard Chatbot (home.html)**
- **Location:** Floating button bottom-right
- **Features:**
  - Quick coding help
  - Debugging assistance
  - Algorithm explanations
  - Markdown formatting (code blocks, bold, inline code)
  - Real-time responses from Grok AI

### **2. AI Assistant Page (ai-assistant.html)**
- **Location:** Dedicated page (`ai-assistant.html`)
- **Features:**
  - Full-screen chat interface
  - Conversation history tracking
  - Context-aware responses
  - Pre-made suggestion chips
  - Professional typing indicators
  - Markdown formatting support

---

## 📡 API Endpoint

Backend endpoint created: `POST /api/grok/chat`

**Request:**
```json
{
  "message": "Explain async/await in Python",
  "conversationHistory": [
    { "role": "user", "content": "previous message" },
    { "role": "assistant", "content": "previous response" }
  ]
}
```

**Response (Success):**
```json
{
  "success": true,
  "response": "Async/await in Python...",
  "model": "grok-beta",
  "usage": { "prompt_tokens": 50, "completion_tokens": 150 }
}
```

**Response (Demo Mode - No API Key):**
```json
{
  "success": false,
  "demo": true,
  "response": "Demo response with helpful coding tips...",
  "error": "X.AI API key not configured"
}
```

---

## 🔧 Technical Details

### **Backend Files:**
- ✅ `backend/grok-api.js` - Grok API route handler
- ✅ `backend/server.js` - Updated to include Grok routes
- ✅ `backend/.env` - Environment variables (includes XAI_API_KEY)

### **Frontend Files:**
- ✅ `script.js` - Updated ChatUI for dashboard chatbot
- ✅ `ai-assistant.html` - Updated AIAssistant object

### **API Configuration:**
```javascript
// In backend/grok-api.js
{
  model: 'grok-beta',
  temperature: 0.7,
  max_tokens: 1000,
  stream: false
}
```

---

## 🎨 Demo Mode

**Without API Key Configured:**
- Both chatbots work in **demo mode**
- Show educational responses about Python, C, and Java
- Display helpful messages about configuring API key
- Still provide value to users testing the platform

**Example Demo Response:**
> "*This is a demo response. To get real AI-powered responses from Grok, add your X.AI API key to the .env file.*"

---

## 🧪 Testing

### **Test Dashboard Chat bot:**
1. Go to `home.html`
2. Click the floating chat button (bottom-right)
3. Type: "Explain async/await in Python"
4. Should get Grok AI response (or demo response)

### **Test AI Assistant Page:**
1. Go to `ai-assistant.html`
2. Try the suggestion chips or type a question
3. Should get context-aware AI responses

### **Test Conversation History:**
1. On AI Assistant page, ask multiple related questions
2. Grok should remember context from previous messages

---

## ⚙️ Advanced Configuration

### **Change AI Model:**

In `backend/grok-api.js`, line 48:
```javascript
model: 'grok-beta',  // Change to grok-4-1-fast-reasoning or other models
```

### **Adjust Response Length:**

```javascript
max_tokens: 1000,  // Increase for longer responses
```

### **Adjust Creativity:**

```javascript
temperature: 0.7,  // 0.0 = precise, 1.0 = creative
```

---

## 🐛 Troubleshooting

### **Chat shows "Connection error":**
- ✅ Check backend server is running on port 3000
- ✅ Check browser console for detailed errors
- ✅ Verify fetch URL is `http://localhost:3000/api/grok/chat`

### **Chat shows "API key not configured":**
- ✅ Check `.env` file has `XAI_API_KEY=your_key`
- ✅ Restart backend server after adding key
- ✅ Verify no typos in key

### **Chat shows demo responses even with API key:**
- ✅ Check API key is valid and active
- ✅ Check X.AI account has credits/billing  
- ✅ Check console for API error messages

---

## 📊 Usage Costs

Grok AI pricing varies. Check [https://x.ai/pricing](https://x.ai/pricing) for current rates.

**Typical costs:**
- ~$0.001 - $0.01 per request depending on model
- Free tier may be available
- Monitor usage in X.AI dashboard

---

## 🎯 Next Steps

1. **Add rate limiting** - Prevent API abuse
2. **Add authentication** - Restrict AI access to logged-in users
3. **Add response caching** - Save costs on common questions
4. **Add feedback system** - Let users rate AI responses
5. **Add code execution** - Let AI generate and run code examples

---

## 📝 Example Usage

**User asks:** "What are pointers in C?"

**Grok responds:**
> Pointers in C are variables that store memory addresses. Think of them as "directions" to data rather than the data itself.
> 
> ```c
> int x = 42;
> int *ptr = &x;  // ptr now points to x
> printf("%d", *ptr);  // Prints 42
> ```
> 
> **Key concepts:**
> - `&` gets the address of a variable
> - `*` dereferences a pointer (accesses the value)
> - Pointers enable dynamic memory allocation

---

## ✅ Integration Complete!

Your Mentorix platform now has **AI-powered coding assistance** in two places:
1. Quick help via dashboard chatbot
2. Deep conversations via AI Assistant page

Both support:
- ✅ Real Grok AI responses
- ✅ Markdown formatting
- ✅ Code syntax highlighting
- ✅ Conversation context
- ✅ Graceful demo mode fallback

**Add your API key to unlock full AI power!** 🚀
