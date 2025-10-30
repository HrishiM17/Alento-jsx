const express = require('express');
const router = express.Router();
const draftController = require('../controllers/draftController');
const { protect } = require('../middleware/auth');

router.get('/', protect, draftController.getDrafts);
router.post('/', protect, draftController.saveDraft);
router.put('/:id', protect, draftController.updateDraft);
router.delete('/:id', protect, draftController.deleteDraft);

module.exports = router;