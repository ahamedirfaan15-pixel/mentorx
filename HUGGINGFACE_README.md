# 🤗 Hugging Face AI Integration - Setup Guide

## ✅ What's Been Configured

I've configured your Mentorix platform to use **Hugging Face Inference API** (Mistral-7B) for the AI assistance features.

---

## 🚀 How to Enable

### **Step 1: Get Your Hugging Face Token**

1. Go to [https://huggingface.co/settings/tokens](https://huggingface.co/settings/tokens)
2. Create a new token (Read access is fine)
3. Copy the token (starts with `hf_...`)

### **Step 2: Add Token to .env**

Open `backend/.env` and replace the placeholder:

```env
HUGGINGFACE_API_KEY=hf_your_actual_token_here
```

### **Step 3: Restart Backend Server**

For the new key to take effect, you **MUST restart the backend server**.

1. Stop the current server (Ctrl+C).
2. Start it again:
   ```bash
   cd backend
   npm start
   ```

---

## 📡 API Endpoint

Backend endpoint: `POST /api/grok/chat`
(Note: We kept the route name `/grok/chat` for compatibility, but it calls Hugging Face).

**Model Used:** `mistralai/Mistral-7B-Instruct-v0.3`
**Provider:** Hugging Face Serverless Inference API

---

## 🔧 Testing

Once configured:
1. Open **Dashboard** -> Click Chat -> Ask "What is Python?"
2. You will get a response from Mistral-7B!

---

**Enjoy the open-source AI power!** 🤗
