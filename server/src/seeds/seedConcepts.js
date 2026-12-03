const mongoose = require('mongoose');
const Concept = require('../models/Concept');
const Quiz = require('../models/Quiz');
const concepts = require('./concepts');
const quizzes = require('./quizzes');
require('dotenv').config();

const seedConcepts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing
    await Quiz.deleteMany({});
    await Concept.deleteMany({});
    console.log('Cleared existing concepts & quizzes');

    // Insert concepts
    const inserted = await Concept.insertMany(concepts);
    console.log(`Seeded ${inserted.length} concepts`);

    // Build a map: concept title -> id
    const titleToId = {};
    inserted.forEach(c => { titleToId[c.title] = c._id; });

    // Insert quizzes linked to their concepts
    let quizCount = 0;
    let questionCount = 0;
    for (const q of quizzes) {
      const conceptId = titleToId[q.conceptTitle];
      if (!conceptId) {
        console.warn(`⚠ No concept found for quiz: "${q.conceptTitle}"`);
        continue;
      }
      await Quiz.create({
        concept: conceptId,
        title: q.title,
        questions: q.questions
      });
      quizCount++;
      questionCount += q.questions.length;
    }
    console.log(`Seeded ${quizCount} quizzes with ${questionCount} questions`);

    await mongoose.disconnect();
    console.log('Done.');
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error.message);
    await mongoose.disconnect();
    process.exit(1);
  }
};

seedConcepts();
