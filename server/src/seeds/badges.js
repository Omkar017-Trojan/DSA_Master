const badges = [
  // Streak badges
  { name: 'First Steps', description: 'Complete your first day of practice', icon: '🌱', category: 'streak', criteriaType: 'streak_length', threshold: 1, xpBonus: 50 },
  { name: 'Week Warrior', description: 'Maintain a 7-day streak', icon: '🔥', category: 'streak', criteriaType: 'streak_length', threshold: 7, xpBonus: 100 },
  { name: 'Monthly Master', description: 'Maintain a 30-day streak', icon: '💪', category: 'streak', criteriaType: 'streak_length', threshold: 30, xpBonus: 300 },
  { name: 'Century Streak', description: 'Maintain a 100-day streak', icon: '🏆', category: 'streak', criteriaType: 'streak_length', threshold: 100, xpBonus: 500 },
  { name: 'Year Champion', description: 'Maintain a 365-day streak', icon: '👑', category: 'streak', criteriaType: 'streak_length', threshold: 365, xpBonus: 1000 },

  // Level badges
  { name: 'Rising Star', description: 'Reach Level 5', icon: '⭐', category: 'level', criteriaType: 'level_reached', threshold: 5, xpBonus: 100 },
  { name: 'Shining Bright', description: 'Reach Level 10', icon: '🌟', category: 'level', criteriaType: 'level_reached', threshold: 10, xpBonus: 200 },
  { name: 'Diamond Mind', description: 'Reach Level 20', icon: '💎', category: 'level', criteriaType: 'level_reached', threshold: 20, xpBonus: 400 },

  // Problems solved badges
  { name: 'First Blood', description: 'Solve your first problem', icon: '🩸', category: 'problems', criteriaType: 'problems_solved', threshold: 1, xpBonus: 50 },
  { name: 'Getting Started', description: 'Solve 10 problems', icon: '📚', category: 'problems', criteriaType: 'problems_solved', threshold: 10, xpBonus: 100 },
  { name: 'Half Century', description: 'Solve 50 problems', icon: '🎯', category: 'problems', criteriaType: 'problems_solved', threshold: 50, xpBonus: 300 },
  { name: 'Century Club', description: 'Solve 100 problems', icon: '🎖️', category: 'problems', criteriaType: 'problems_solved', threshold: 100, xpBonus: 500 },

  // Difficulty badges
  { name: 'Easy Does It', description: 'Solve 30 easy problems', icon: '🟢', category: 'difficulty', criteriaType: 'difficulty_solved', threshold: 30, xpBonus: 150 },
  { name: 'Medium Rare', description: 'Solve 20 medium problems', icon: '🟡', category: 'difficulty', criteriaType: 'difficulty_solved', threshold: 20, xpBonus: 200 },
  { name: 'Hard Core', description: 'Solve 10 hard problems', icon: '🔴', category: 'difficulty', criteriaType: 'difficulty_solved', threshold: 10, xpBonus: 300 },

  // Plans badges
  { name: 'Planner', description: 'Start your first study plan', icon: '📋', category: 'plans', criteriaType: 'plans_started', threshold: 1, xpBonus: 50 },

  // Groups badges
  { name: 'Social Butterfly', description: 'Join your first group', icon: '👥', category: 'groups', criteriaType: 'groups_joined', threshold: 1, xpBonus: 50 },

  // Notes badges
  { name: 'Note Taker', description: 'Write 10 notes', icon: '📝', category: 'notes', criteriaType: 'notes_written', threshold: 10, xpBonus: 50 }
];

module.exports = badges;
