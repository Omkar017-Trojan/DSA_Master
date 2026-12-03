const Badge = require('../models/Badge');
const UserBadge = require('../models/UserBadge');
const User = require('../models/User');

/**
 * Check and award badges based on a context event
 * @param {string} userId - The user ID
 * @param {object} context - { type: 'streak_length', value: 7 }
 * @returns {array} Array of newly earned badge objects
 */
const checkAndAwardBadges = async (userId, context) => {
  try {
    const { type, value } = context;

    // Find all badges matching this criteria type where threshold <= value
    const candidateBadges = await Badge.find({
      criteriaType: type,
      threshold: { $lte: value }
    });

    if (candidateBadges.length === 0) return [];

    // Find which badges the user already has
    const existingBadges = await UserBadge.find({
      user: userId,
      badge: { $in: candidateBadges.map(b => b._id) }
    });
    const existingBadgeIds = new Set(existingBadges.map(ub => ub.badge.toString()));

    // Award new badges
    const newBadges = [];
    let totalXpBonus = 0;

    for (const badge of candidateBadges) {
      if (!existingBadgeIds.has(badge._id.toString())) {
        await UserBadge.create({ user: userId, badge: badge._id });
        newBadges.push(badge);
        totalXpBonus += badge.xpBonus;
      }
    }

    // Award XP bonus to user
    if (newBadges.length > 0 && totalXpBonus > 0) {
      const user = await User.findById(userId);
      user.xp += totalXpBonus;
      user.level = Math.floor(user.xp / 500) + 1;
      await user.save();
    }

    return newBadges;
  } catch (error) {
    console.error('Badge check error:', error.message);
    return [];
  }
};

/**
 * Get all badges with earned status for a user
 */
const getBadgesWithStatus = async (userId) => {
  const badges = await Badge.find().sort({ category: 1, threshold: 1 });
  const userBadges = await UserBadge.find({ user: userId });
  const earnedMap = {};
  userBadges.forEach(ub => {
    earnedMap[ub.badge.toString()] = ub.earnedAt;
  });

  return badges.map(badge => ({
    ...badge.toObject(),
    earned: earnedMap[badge._id.toString()] || null
  }));
};

module.exports = { checkAndAwardBadges, getBadgesWithStatus };
