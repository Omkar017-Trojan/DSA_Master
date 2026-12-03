const mongoose = require('mongoose');

const badgeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    description: {
      type: String,
      required: true
    },
    icon: {
      type: String,
      required: true
    },
    category: {
      type: String,
      enum: ['streak', 'level', 'problems', 'difficulty', 'plans', 'groups', 'notes'],
      required: true
    },
    criteriaType: {
      type: String,
      enum: [
        'streak_length',
        'level_reached',
        'problems_solved',
        'difficulty_solved',
        'plans_started',
        'groups_joined',
        'notes_written'
      ],
      required: true
    },
    threshold: {
      type: Number,
      required: true
    },
    xpBonus: {
      type: Number,
      default: 50
    }
  },
  { timestamps: true }
);

const Badge = mongoose.model('Badge', badgeSchema);
module.exports = Badge;
