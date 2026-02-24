/* =========================================
   DATABASE - MongoDB with Mongoose
   ========================================= */

const mongoose = require('mongoose');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mentorix';

mongoose.connect(MONGODB_URI)
    .then(() => console.log('✅ Connected to MongoDB'))
    .catch(err => console.error('❌ MongoDB Connection Error:', err));

// --- SCHEMAS ---

// Challenge Schema
const challengeSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'easy' },
    coins: { type: Number, default: 0 },
    category: { type: String, default: 'General' },

    // Multi-Language Support
    supportedLanguages: [{ type: String }], // ['javascript', 'python', 'c', 'java']
    starterTemplates: { type: Map, of: String },
    driverTemplates: { type: Map, of: String }, // Hidden wrapper code for execution

    testCases: [{
        input: { type: String, required: true },
        expectedOutput: { type: String, required: true },
        isHidden: { type: Boolean, default: false }
    }],

    // Stats
    totalAttempts: { type: Number, default: 0 },
    successfulSolves: { type: Number, default: 0 }
});

const Challenge = mongoose.model('Challenge', challengeSchema);

// User Progress Schema
const userProgressSchema = new mongoose.Schema({
    userId: { type: String, required: true, unique: true },
    username: { type: String, default: 'Anonymous' },
    solvedChallenges: [{ type: String }], // Array of challenge IDs
    coins: { type: Number, default: 0 },
    problemsSolved: { type: Number, default: 0 },

    // Detailed stats for "Competitive Mode"
    stats: {
        totalSubmissions: { type: Number, default: 0 },
        easySolved: { type: Number, default: 0 },
        mediumSolved: { type: Number, default: 0 },
        hardSolved: { type: Number, default: 0 }
    }
});

const UserProgress = mongoose.model('UserProgress', userProgressSchema);

// --- HELPER FUNCTIONS ---

// Initialize or get user progress
async function getUserProgress(userId, username = 'Anonymous') {
    let progress = await UserProgress.findOne({ userId });
    if (!progress) {
        progress = new UserProgress({
            userId,
            username,
            solvedChallenges: [],
            coins: 0,
            problemsSolved: 0,
            stats: {
                totalSubmissions: 0,
                easySolved: 0,
                mediumSolved: 0,
                hardSolved: 0
            }
        });
        await progress.save();
    }
    return progress;
}

// Update leaderboard
async function updateLeaderboard(userId, username, coins, solved) {
    await UserProgress.findOneAndUpdate(
        { userId },
        {
            username,
            coins,
            problemsSolved: solved
        },
        { upsert: true }
    );
}

// Get sorted leaderboard
async function getLeaderboard() {
    return await UserProgress.find()
        .sort({ coins: -1 })
        .limit(100)
        .select('userId username coins problemsSolved');
}

module.exports = {
    Challenge,
    UserProgress,
    getUserProgress,
    updateLeaderboard,
    getLeaderboard
};
