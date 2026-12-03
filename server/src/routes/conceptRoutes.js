const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  getAllConcepts,
  getConceptsByTopic,
  getConcept,
  submitQuiz
} = require('../controllers/conceptController');

router.use(protect);

router.get('/', getAllConcepts);
router.get('/topic/:topic', getConceptsByTopic);
router.get('/:id', getConcept);
router.post('/:id/quiz/submit', submitQuiz);

module.exports = router;
