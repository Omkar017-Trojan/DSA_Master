const User = require('../models/User');
const UserBadge = require('../models/UserBadge');
const Badge = require('../models/Badge');

// @desc    Get user's public shareable card data
// @route   GET /api/users/:id/card
const getCardData = async (req, res) => {
  try {
    const userId = req.params.id;

    const user = await User.findById(userId).select('name xp level maxStreak createdAt');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Get earned badges
    const userBadges = await UserBadge.find({ user: userId })
      .populate('badge', 'title icon url category')
      .sort({ earnedAt: -1 })
      .limit(5);

    // Calculate XP to next level
    const xpToNext = 500 - (user.xp % 500);
    const nextLevel = user.level + 1;

    // Format join date
    const joinDate = user.createdAt.toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric'
    });

    res.json({
      success: true,
      data: {
        user: {
          name: user.name,
          level: user.level,
          xp: user.xp,
          xpToNext,
          nextLevel,
          maxStreak: user.maxStreak || 0,
          joinDate
        },
        badges: userBadges.map(ub => ({
          title: ub.badge?.title,
          icon: ub.badge?.icon,
          category: ub.badge?.category
        })),
        createdAt: user.createdAt.toISOString()
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getCardData };