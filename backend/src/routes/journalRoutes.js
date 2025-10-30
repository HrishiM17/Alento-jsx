const express = require('express');
const router = express.Router();
const journalController = require('../controllers/journalController');
const { protect } = require('../middleware/auth');

router.get('/', protect, journalController.getJournalEntries);
router.post('/', protect, journalController.createJournalEntry);
router.put('/:id', protect, journalController.updateJournalEntry);
router.delete('/:id', protect, journalController.deleteJournalEntry);

module.exports = router;