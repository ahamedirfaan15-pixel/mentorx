# Practice Problems Backend Server

This backend server handles multi-language code execution using the Judge0 API.

## Setup Instructions

### 1. Get Judge0 API Key

1. Go to [RapidAPI - Judge0](https://rapidapi.com/judge0-official/api/judge0-ce)
2. Sign up for a free account
3. Subscribe to the **FREE tier** (500 requests/month)
4. Copy your **X-RapidAPI-Key**

### 2. Configure the Server

Open `server.js` and replace `YOUR_RAPIDAPI_KEY_HERE` with your actual API key:

```javascript
const RAPIDAPI_KEY = 'your-actual-key-here';
```

### 3. Install Dependencies

```bash
cd backend
npm install
```

### 4. Start the Server

```bash
npm start
```

The server will run on `http://localhost:3000`

### 5. Test the Server

Open your browser and visit:
```
http://localhost:3000/health
```

You should see:
```json
{"status":"OK","message":"Code execution server is running"}
```

## API Endpoints

### POST /execute
Execute a single code submission.

**Request:**
```json
{
  "code": "print('Hello World')",
  "language": "python",
  "input": ""
}
```

**Response:**
```json
{
  "success": true,
  "output": "Hello World",
  "error": null,
  "status": "Accepted",
  "time": "0.001",
  "memory": "3456"
}
```

### POST /execute-batch
Execute code against multiple test cases.

**Request:**
```json
{
  "code": "n = int(input())\nprint(n * 2)",
  "language": "python",
  "testCases": [
    {"input": "5", "expected": "10"},
    {"input": "10", "expected": "20"}
  ]
}
```

**Response:**
```json
{
  "results": [
    {
      "index": 1,
      "passed": true,
      "output": "10",
      "expected": "10",
      "error": null,
      "status": "Accepted"
    }
  ],
  "allPassed": true
}
```

## Supported Languages

- **Python** (language: "python", ID: 71)
- **C** (language: "c", ID: 50)

## Adding More Languages

To add support for more languages:

1. Find the language ID from [Judge0 Documentation](https://ce.judge0.com/#statuses-and-languages-language-get)
2. Add to `LANGUAGE_IDS` object in `server.js`:

```javascript
const LANGUAGE_IDS = {
    python: 71,
    c: 50,
    cpp: 54,        // C++ (GCC 9.2.0)
    java: 62,       // Java (OpenJDK 13.0.1)
    javascript: 63  // JavaScript (Node.js 12.14.0)
};
```

## Troubleshooting

**Error: "RAPIDAPI_KEY is not set"**
- Make sure you've replaced `YOUR_RAPIDAPI_KEY_HERE` with your actual key

**Error: "Port 3000 is already in use"**
- Change `PORT` in `server.js` to a different port (e.g., 3001)

**Slow execution**
- Free tier has rate limits. Execution may take 2-5 seconds per submission.

**Rate limit exceeded**
- Free tier allows 500 requests/month
- Consider upgrading to a paid plan for production use

## Security Notes

⚠️ **Never commit your API key to version control!**

Create a `.env` file for production:

```bash
npm install dotenv
```

```javascript
require('dotenv').config();
const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY;
```

## Development Mode

For auto-restart on file changes:

```bash
npm run dev
```
