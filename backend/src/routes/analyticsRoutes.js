const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analyticsController');
const { protect } = require('../middleware/auth');

router.get('/overview', protect, analyticsController.getOverview);
router.get('/posts/:id', protect, analyticsController.getPostAnalytics);

module.exports = router;