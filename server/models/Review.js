const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  series: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Series',
    required: true
  },
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
  },
  content: {
    type: String,
    required: true,
    minlength: 50,
    maxlength: 5000
  },
  ratings: {
    overall: {
      type: Number,
      required: true,
      min: 1,
      max: 10
    },
    story: {
      type: Number,
      min: 1,
      max: 10
    },
    animation: {
      type: Number,
      min: 1,
      max: 10
    },
    characters: {
      type: Number,
      min: 1,
      max: 10
    },
    music: {
      type: Number,
      min: 1,
      max: 10
    }
  },
  containsSpoilers: {
    type: Boolean,
    default: false
  },
  episodesWatched: {
    type: Number,
    required: true
  },
  helpful: {
    count: {
      type: Number,
      default: 0
    },
    users: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }]
  },
  unhelpful: {
    count: {
      type: Number,
      default: 0
    },
    users: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }]
  },
  comments: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    text: String,
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Prevent duplicate reviews from same user for same series
reviewSchema.index({ user: 1, series: 1 }, { unique: true });

module.exports = mongoose.model('Review', reviewSchema);
