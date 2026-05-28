const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  longDescription: String,
  technologies: [{
    type: String,
    trim: true
  }],
  image: String,
  imageUrl: String,
  liveUrl: String,
  githubUrl: String,
  category: {
    type: String,
    enum: ['web', 'mobile', 'desktop', 'machine-learning', 'data-science', 'other'],
    default: 'web'
  },
  featured: {
    type: Boolean,
    default: false
  },
  highlights: [String],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Project', projectSchema);
