const User = require('../models/User');
const UserPreferences = require('../models/UserPreferences');

exports.savePreferences = async (req, res) => {
  try {
    const { industries, topics, contentPreferences, tone } = req.body;

    // Validate data
    if (!industries || !topics || !contentPreferences || !tone) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Save or update preferences
    let preferences = await UserPreferences.findOne({ userId: req.user._id });

    if (preferences) {
      preferences.industries = industries;
      preferences.topics = topics;
      preferences.contentPreferences = contentPreferences;
      preferences.tone = tone;
      await preferences.save();
    } else {
      preferences = await UserPreferences.create({
        userId: req.user._id,
        industries,
        topics,
        contentPreferences,
        tone
      });
    }

    // Update user onboarding status
    await User.findByIdAndUpdate(req.user._id, { onboardingCompleted: true });

    res.json({
      success: true,
      message: 'Preferences saved successfully',
      preferences
    });
  } catch (error) {
    res.status(500).json({ message: 'Error saving preferences', error: error.message });
  }
};

exports.getOnboardingStatus = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const preferences = await UserPreferences.findOne({ userId: req.user._id });

    res.json({
      onboardingCompleted: user.onboardingCompleted,
      preferences
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching onboarding status' });
  }
};