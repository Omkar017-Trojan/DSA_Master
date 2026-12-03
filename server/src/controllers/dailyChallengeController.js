const Problem = require('../models/Problem');
const UserProgress = require('../models/UserProgress');
const DailyChallenge = require('../models/DailyChallenge');

// @desc    Get today's daily challenge for user
// @route   GET /api/daily/today
const getTodaysChallenge = async (req, res) => {
  try {
    const userId = req.user.id;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Check if already claimed today
    let challenge = await DailyChallenge.findOne({
      user: userId,
      date: today
    }).populate('problem', 'title description difficulty topic tags leetcodeUrl');

    if (challenge) {
      return res.json({ success: true, data: challenge });
    }

    // Find unsolved problems
    const solvedProgress = await UserProgress.find({ user: userId, status: 'solved' }).select('problem');
    const solvedProblemIds = solvedProgress.map(p => p.problem);

    // Get all problems from the database
    const allProblems = await Problem.find({ _id: { $nin: solvedProblemIds } });

    if (allProblems.length === 0) {
      // Fallback to any problem if all solved
      const anyProblem = await Problem.findOne().select('title description difficulty topic tags leetcodeUrl');
      challenge = await DailyChallenge.create({
        user: userId,
        date: today,
        problem: anyProblem._id
      });
    } else {
      // Deterministically pick one based on date and user
      const seed = today.toISOString().split('T')[0] + userId.toString();
      let hash = 0;
      for (let i = 0; i < seed.length; i++) hash = ((hash << 5) - hash) + seed.charCodeAt(i);
      hash |= 0;
      const index = Math.abs(hash) % allProblems.length;
      challenge = await DailyChallenge.create({
        user: userId,
        date: today,
        problem: allProblems[index]._id
      });
    }

    challenge = await challenge.populate('problem', 'title description difficulty topic tags leetcodeUrl');

    res.json({ success: true, data: challenge });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get user's daily challenge history (last 7 days)
// @route   GET /api/daily/history
const getChallengeHistory = async (req, res) => {
  try {
    const userId = req.user.id;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Get the last 7 days' challenges
    const startDate = new Date(today);
    startDate.setDate(startDate.getDate() - 6);

    const challenges = await DailyChallenge.find({
      user: userId,
      date: { $gte: startDate, $lte: today }
    })
      .populate('problem', 'title description difficulty topic tags')
      .sort({ date: -1 });

    res.json({ success: true, data: challenges });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Mark today's challenge as solved
// @route   PUT /api/daily/today/solve
const markChallengeSolved = async (req, res) => {
  try {
    const userId = req.user.id;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let challenge = await DailyChallenge.findOne({
      user: userId,
      date: today
    });

    if (!challenge) {
      return res.status(404).json({ success: false, message: 'No challenge for today' });
    }

    challenge.status = 'solved';
    challenge.timeTaken = req.body.timeTaken;
    await challenge.save();

    // Award XP
    const user = await require('../models/User').findById(userId);
    const XP_FOR_CHALLENGE = 50;
    user.xp += XP_FOR_CHALLENGE;
    user.level = Math.floor(user.xp / 500) + 1;
    await user.save();

    res.json({ success: true, data: challenge, xpEarned: XP_FOR_CHALLENGE });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getTodaysChallenge, getChallengeHistory, markChallengeSolved };