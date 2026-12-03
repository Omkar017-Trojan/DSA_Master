const mongoose = require('mongoose');

const dailyChallengeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    date: {
      type: Date,
      required: true
    },
    problem: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Problem',
      required: true
    },
    status: {
      type: String,
      enum: ['pending', 'solved', 'skipped'],
      default: 'pending'
    },
    timeTaken: {
      type: Number
    }
  },
  { timestamps: true }
);

dailyChallengeSchema.index({ user: 1, date: 1 }, { unique: true });

const DailyChallenge = mongoose.model('DailyChallenge', dailyChallengeSchema);

module.exports = DailyChallenge;