const mongoose = require('mongoose');

const videoSchema = new mongoose.Schema({
  title: { type: String, required: true },
  url: { type: String, required: true },
  channel: { type: String, required: true },
  duration: { type: String }
});

const exampleSchema = new mongoose.Schema({
  code: { type: String, required: true },
  language: { type: String, default: 'python' },
  explanation: String
});

const conceptSchema = new mongoose.Schema(
  {
    topic: {
      type: String,
      required: true,
      enum: [
        'arrays', 'strings', 'hashmaps', 'two-pointers',
        'linked-lists', 'stacks-queues', 'trees', 'graphs',
        'dynamic-programming', 'greedy', 'backtracking',
        'binary-search', 'sorting', 'math', 'bit-manipulation',
        'sliding-window', 'heap', 'trie', 'design', 'other'
      ]
    },
    title: {
      type: String,
      required: true,
      trim: true
    },
    content: {
      type: String,
      required: true
    },
    difficulty: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      default: 'beginner'
    },
    order: {
      type: Number,
      default: 0
    },
    estimatedMinutes: {
      type: Number,
      default: 8
    },
    videos: [videoSchema],
    examples: [exampleSchema]
  },
  { timestamps: true }
);

const Concept = mongoose.model('Concept', conceptSchema);
module.exports = Concept;
