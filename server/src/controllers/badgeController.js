const { getBadgesWithStatus } = require('../services/badgeService');
const UserBadge = require('../models/UserBadge');

// @desc    Get all badges with earned status for current user
// @route   GET /api/badges
const getAllBadges = async (req, res) => {
  try {
    const badges = await getBadgesWithStatus(req.user.id);

    const earnedCount = badges.filter(b => b.earned).length;

    res.json({
      success: true,
      data: {
        badges,
        earnedCount,
        totalCount: badges.length
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get user's earned badges only
// @route   GET /api/badges/me
const getMyBadges = async (req, res) => {
  try {
    const userBadges = await UserBadge.find({ user: req.user.id })
      .populate('badge')
      .sort({ earnedAt: -1 });

    res.json({ success: true, data: userBadges });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getAllBadges, getMyBadges };
