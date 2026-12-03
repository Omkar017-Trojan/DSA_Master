const express = require('express');
const router = express.Router();
const {
  getTodaysChallenge,
  getChallengeHistory,
  markChallengeSolved
} = require('../controllers/dailyChallengeController');
const { protect } = require('../middleware/authMiddleware');

router.get('/today', protect, getTodaysChallenge);
router.get('/history', protect, getChallengeHistory);
router.put('/today/solve', protect, markChallengeSolved);

module.exports = router;