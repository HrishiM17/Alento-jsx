const express = require('express');
const router = express.Router();
const passport = require('passport');
const authController = require('../controllers/authController');
const { protect } = require('../middleware/auth');

// LinkedIn OAuth
router.get('/linkedin', passport.authenticate('linkedin'));

router.get('/linkedin/callback',
  passport.authenticate('linkedin', { session: false }),
  authController.linkedInCallback
);

// Get current user
router.get('/me', protect, authController.getCurrentUser);

// Logout
router.post('/logout', protect, authController.logout);

module.exports = router;