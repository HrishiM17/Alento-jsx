const express = require('express');
const router = express.Router();
const onboardingController = require('../controllers/onboardingController');
const { protect } = require('../middleware/auth');

router.post('/preferences', protect, onboardingController.savePreferences);
router.get('/status', protect, onboardingController.getOnboardingStatus);

module.exports = router;