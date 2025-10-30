const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');
const { protect } = require('../middleware/auth');

router.post('/generate', protect, aiController.generateContent);
router.post('/improve', protect, aiController.improveContent);
router.post('/hashtags', protect, aiController.generateHashtags);

module.exports = router;