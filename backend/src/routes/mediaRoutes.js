const express = require('express');
const router = express.Router();
const mediaController = require('../controllers/mediaController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.post('/upload', protect, upload.single('file'), mediaController.uploadMedia);
router.delete('/:id', protect, mediaController.deleteMedia);

module.exports = router;