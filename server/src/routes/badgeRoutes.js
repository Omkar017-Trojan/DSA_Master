const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { getAllBadges, getMyBadges } = require('../controllers/badgeController');

router.use(protect);

router.get('/me', getMyBadges);
router.get('/', getAllBadges);

module.exports = router;
