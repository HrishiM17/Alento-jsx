const express = require('express');
const router = express.Router();
const supportController = require('../controllers/supportController');
const { protect } = require('../middleware/auth');

router.post('/', protect, supportController.createSupportRequest);
router.get('/', protect, supportController.getUserSupportRequests);
router.get('/:id', protect, supportController.getSupportRequest);

module.exports = router;