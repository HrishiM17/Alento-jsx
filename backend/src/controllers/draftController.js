const Draft = require('../models/Draft');

exports.getDrafts = async (req, res) => {
  try {
    const drafts = await Draft.find({ userId: req.user._id })
      .sort({ updatedAt: -1 });
    
    res.json(drafts);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching drafts' });
  }
};

exports.saveDraft = async (req, res) => {
  try {
    const { title, content, media, hashtags } = req.body;

    const draft = await Draft.create({
      userId: req.user._id,
      title,
      content,
      media: media || [],
      hashtags: hashtags || []
    });

    res.status(201).json(draft);
  } catch (error) {
    res.status(500).json({ message: 'Error saving draft' });
  }
};

exports.updateDraft = async (req, res) => {
  try {
    const draft = await Draft.findOne({ 
      _id: req.params.id, 
      userId: req.user._id 
    });

    if (!draft) {
      return res.status(404).json({ message: 'Draft not found' });
    }

    const { title, content, media, hashtags } = req.body;

    draft.title = title || draft.title;
    draft.content = content || draft.content;
    draft.media = media || draft.media;
    draft.hashtags = hashtags || draft.hashtags;

    await draft.save();

    res.json(draft);
  } catch (error) {
    res.status(500).json({ message: 'Error updating draft' });
  }
};

exports.deleteDraft = async (req, res) => {
  try {
    const draft = await Draft.findOne({ 
      _id: req.params.id, 
      userId: req.user._id 
    });

    if (!draft) {
      return res.status(404).json({ message: 'Draft not found' });
    }

    await draft.deleteOne();

    res.json({ message: 'Draft deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting draft' });
  }
};