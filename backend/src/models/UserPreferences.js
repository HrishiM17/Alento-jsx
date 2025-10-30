const mongoose = require('mongoose');

const userPreferencesSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  industries: [{
    type: String
  }],
  topics: [{
    type: String
  }],
  contentPreferences: [{
    type: String
  }],
  tone: {
    type: String,
    enum: ['casual', 'professional', 'motivational', 'inspirational', 'informative']
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('UserPreferences', userPreferencesSchema);