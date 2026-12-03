const Concept = require('../models/Concept');
const Quiz = require('../models/Quiz');
const UserProgress = require('../models/UserProgress');
const User = require('../models/User');

// @desc    Get all concepts grouped by topic
// @route   GET /api/concepts
const getAllConcepts = async (req, res) => {
  try {
    const concepts = await Concept.find()
      .sort({ topic: 1, order: 1 })
      .select('topic title difficulty estimatedMinutes order');

    // Group by topic
    const grouped = {};
    concepts.forEach(c => {
      if (!grouped[c.topic]) grouped[c.topic] = [];
      grouped[c.topic].push(c);
    });

    // Get user's completed concepts (they've taken the quiz)
    const completedConcepts = await UserProgress.find({
      user: req.user.id,
      status: { $in: ['solved', 'revision'] }
    }).populate('problem', 'topic');

    // For now, we track quiz completion separately
    // Get quiz results from a simple approach
    const topics = Object.keys(grouped).map(topic => {
      const topicConcepts = grouped[topic];
      return {
        topic,
        concepts: topicConcepts,
        totalConcepts: topicConcepts.length
      };
    });

    res.json({ success: true, data: topics });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get concepts by topic
// @route   GET /api/concepts/topic/:topic
const getConceptsByTopic = async (req, res) => {
  try {
    const concepts = await Concept.find({ topic: req.params.topic })
      .sort({ order: 1 });

    res.json({ success: true, data: concepts });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single concept with quiz
// @route   GET /api/concepts/:id
const getConcept = async (req, res) => {
  try {
    const concept = await Concept.findById(req.params.id);
    if (!concept) {
      return res.status(404).json({ success: false, message: 'Concept not found' });
    }

    const quiz = await Quiz.findOne({ concept: concept._id });

    // Get next concept in same topic
    const nextConcept = await Concept.findOne({
      topic: concept.topic,
      order: { $gt: concept.order }
    }).sort({ order: 1 });

    res.json({
      success: true,
      data: {
        concept,
        quiz: quiz || null,
        nextConcept: nextConcept ? { _id: nextConcept._id, title: nextConcept.title } : null
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Submit quiz answers
// @route   POST /api/concepts/:id/quiz/submit
const submitQuiz = async (req, res) => {
  try {
    const { answers } = req.body; // Array of answer strings
    const concept = await Concept.findById(req.params.id);

    if (!concept) {
      return res.status(404).json({ success: false, message: 'Concept not found' });
    }

    const quiz = await Quiz.findOne({ concept: concept._id });
    if (!quiz) {
      return res.status(404).json({ success: false, message: 'Quiz not found' });
    }

    // Grade answers
    let correct = 0;
    const results = quiz.questions.map((q, i) => {
      const userAnswer = (answers[i] || '').trim().toLowerCase();
      const expected = q.correctAnswer.trim().toLowerCase();
      const isCorrect = userAnswer === expected;
      if (isCorrect) correct++;

      return {
        questionIndex: i,
        correct: isCorrect,
        correctAnswer: q.correctAnswer,
        explanation: q.explanation
      };
    });

    const total = quiz.questions.length;
    const score = Math.round((correct / total) * 100);
    const xpEarned = correct * 10 + (correct === total ? 50 : 0); // 10 per correct + 50 bonus for perfect

    // Award XP
    const user = await User.findById(req.user.id);
    const oldLevel = user.level;
    user.xp += xpEarned;
    user.level = Math.floor(user.xp / 500) + 1;
    await user.save();

    const leveledUp = user.level > oldLevel;

    res.json({
      success: true,
      data: {
        correct,
        total,
        score,
        xpEarned,
        leveledUp,
        newLevel: user.level,
        results
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getAllConcepts, getConceptsByTopic, getConcept, submitQuiz };
