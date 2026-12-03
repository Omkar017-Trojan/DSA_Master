const Problem = require('../models/Problem');
const UserProgress = require('../models/UserProgress');

// @desc    Get all problems
// @route   GET /api/problems
const getProblems = async (req, res) => {
  try {
    const { difficulty, topic, search } = req.query;

    // Build filter object
    const filter = {};

    if (difficulty) filter.difficulty = difficulty;
    if (topic) filter.topic = topic;
    if (search) {
      filter.title = { $regex: search, $options: 'i' }; // case-insensitive
    }

    const problems = await Problem.find(filter)
      .select('-testCases')  // Don't send test cases in list view
      .sort({ frequency: -1 });

    res.json({
      success: true,
      count: problems.length,
      data: problems
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get daily challenge problem
// @route   GET /api/problems/daily
const getDailyChallenge = async (req, res) => {
  try {
    const userId = req.user.id;
    // Find problems already solved by user
    const solvedProgress = await UserProgress.find({ user: userId, status: 'solved' }).select('problem');
    const solvedProblemIds = solvedProgress.map(p => p.problem);

    // Find unsolved problems
    let unsolved = await Problem.find({ _id: { $nin: solvedProblemIds } }).select('-testCases');
    if (unsolved.length === 0) {
      // Fallback to any problem if all solved
      unsolved = await Problem.find().select('-testCases');
    }

    // Pick deterministic daily problem based on date (YYYY-MM-DD) and user ID
    const todayStr = new Date().toISOString().split('T')[0];
    let hash = 0;
    const seedStr = todayStr + userId.toString();
    for (let i = 0; i < seedStr.length; i++) {
      hash = ((hash << 5) - hash) + seedStr.charCodeAt(i);
      hash |= 0;
    }
    const index = Math.abs(hash) % unsolved.length;
    const dailyProblem = unsolved[index];

    res.json({ success: true, data: dailyProblem });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get problem by slug
// @route   GET /api/problems/:slug
const getProblem = async (req, res) => {
  try {
    const problem = await Problem.findOne({ slug: req.params.slug });

    if (!problem) {
      return res.status(404).json({
        success: false,
        message: 'Problem not found'
      });
    }

    res.json({ success: true, data: problem });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create a problem
// @route   POST /api/problems
const createProblem = async (req, res) => {
  try {
    const { title, description, difficulty, topic, tags, leetcodeUrl, companies, testCases } = req.body;

    const existing = await Problem.findOne({ title });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Problem already exists' });
    }

    const problem = await Problem.create({
      title, description, difficulty, topic, tags, leetcodeUrl, companies, testCases
    });

    res.status(201).json({ success: true, data: problem });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getProblems, getDailyChallenge, getProblem, createProblem };
