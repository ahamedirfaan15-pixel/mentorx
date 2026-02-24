const mongoose = require('mongoose');
const { Challenge } = require('./database');

async function debug() {
    try {
        // Wait for connection (handled in database.js, but let's give it a moment)
        await new Promise(resolve => setTimeout(resolve, 2000));

        console.log('--- DEBUGGING CHALLENGES ---');
        const count = await Challenge.countDocuments();
        console.log(`Total Challenges in DB: ${count}`);

        if (count === 0) {
            console.log('⚠️ DB is empty! Please run: node seed.js');
        } else {
            const sample = await Challenge.findOne();
            console.log('Sample Challenge Languages:', sample.supportedLanguages);

            const jsCount = await Challenge.countDocuments({ supportedLanguages: 'javascript' });
            console.log(`Challenges supporting 'javascript': ${jsCount}`);
        }

        process.exit(0);
    } catch (err) {
        console.error('Debug Error:', err);
        process.exit(1);
    }
}

debug();
