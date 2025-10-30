const openaiService = require('../services/openaiService');
const UserPreferences = require('../models/UserPreferences');

exports.generateContent = async (req, res) => {
  try {
    const { prompt } = req.body;
    
    if (!prompt) {
      return res.status(400).json({ message: 'Prompt is required' });
    }

    // Get user preferences for tone and style
    const preferences = await UserPreferences.findOne({ userId: req.user._id });

    const content = await openaiService.generateContent(prompt, preferences);

    res.json({ content });
  } catch (error) {
    res.status(500).json({ message: 'Error generating content', error: error.message });
  }
};

exports.improveContent = async (req, res) => {
  try {
    const { content } = req.body;

    if (!content) {
      return res.status(400).json({ message: 'Content is required' });
    }

    const preferences = await UserPreferences.findOne({ userId: req.user._id });
    const improved = await openaiService.improveContent(content, preferences);

    res.json({ content: improved });
  } catch (error) {
    res.status(500).json({ message: 'Error improving content' });
  }
};

exports.generateHashtags = async (req, res) => {
  try {
    const { content } = req.body;

    if (!content) {
      return res.status(400).json({ message: 'Content is required' });
    }

    const hashtags = await openaiService.generateHashtags(content);

    res.json({ hashtags });
  } catch (error) {
    res.status(500).json({ message: 'Error generating hashtags' });
  }
};