const Journal = require('../models/Journal');

exports.getJournalEntries = async (req, res) => {
  try {
    const entries = await Journal.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .limit(30); // Last 30 entries
    
    res.json(entries);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching journal entries' });
  }
};

exports.createJournalEntry = async (req, res) => {
  try {
    const { content, hashtags } = req.body;

    if (!content) {
      return res.status(400).json({ message: 'Content is required' });
    }

    const entry = await Journal.create({
      userId: req.user._id,
      content,
      hashtags: hashtags || []
    });

    res.status(201).json(entry);
  } catch (error) {
    res.status(500).json({ message: 'Error creating journal entry' });
  }
};

exports.updateJournalEntry = async (req, res) => {
  try {
    const entry = await Journal.findOne({ 
      _id: req.params.id, 
      userId: req.user._id 
    });

    if (!entry) {
      return res.status(404).json({ message: 'Journal entry not found' });
    }

    const { content, hashtags } = req.body;

    entry.content = content || entry.content;
    entry.hashtags = hashtags || entry.hashtags;

    await entry.save();

    res.json(entry);
  } catch (error) {
    res.status(500).json({ message: 'Error updating journal entry' });
  }
};

exports.deleteJournalEntry = async (req, res) => {
  try {
    const entry = await Journal.findOne({ 
      _id: req.params.id, 
      userId: req.user._id 
    });

    if (!entry) {
      return res.status(404).json({ message: 'Journal entry not found' });
    }

    await entry.deleteOne();

    res.json({ message: 'Journal entry deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting journal entry' });
  }
};