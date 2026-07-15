require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env') });

const mongoose = require('mongoose');
const connectDatabase = require('../config/database');
const { seedData } = require('../../database/seed-data');

const runSeed = async () => {
  try {
    await connectDatabase();
    await seedData();
  } catch (error) {
    console.error('Seeding failed:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
    console.log('Database connection closed.');
  }
};

runSeed();
