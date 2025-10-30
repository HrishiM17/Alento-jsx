const mongoose = require('mongoose');

const draftSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: String,
  content: {
    type: String,
    required: true
  },
  media: [{
    type: String,
    url: String
  }],
  hashtags: [String]
}, {
  timestamps: true
});

module.exports = mongoose.model('Draft', draftSchema);