const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  linkedinId: {
    type: String,
    required: true,
    unique: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  profilePicture: String,
  accessToken: String,
  refreshToken: String,
  onboardingCompleted: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('User', userSchema);