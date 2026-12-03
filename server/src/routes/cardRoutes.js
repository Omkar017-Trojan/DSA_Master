const express = require('express');
const router = express.Router();
const { getCardData } = require('../controllers/cardController');
const { protect } = require('../middleware/authMiddleware');

// Get card data for a specific user (public)
router.get('/:id', getCardData);

module.exports = router;