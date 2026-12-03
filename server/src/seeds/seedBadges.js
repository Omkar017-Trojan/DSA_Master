const mongoose = require('mongoose');
const Badge = require('../models/Badge');
const badges = require('./badges');
require('dotenv').config();

const seedBadges = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    await Badge.deleteMany({});
    console.log('Cleared existing badges');

    await Badge.insertMany(badges);
    console.log(`Seeded ${badges.length} badges`);

    await mongoose.disconnect();
    console.log('Done.');
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error.message);
    await mongoose.disconnect();
    process.exit(1);
  }
};

seedBadges();
