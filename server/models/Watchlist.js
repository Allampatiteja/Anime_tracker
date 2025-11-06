const mongoose = require('mongoose');

const watchlistSchema = new mongoose.Schema({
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
  status: {
    type: String,
    enum: ['watching', 'completed', 'plan-to-watch', 'on-hold', 'dropped'],
    default: 'plan-to-watch'
  },
  progress: {
    currentEpisode: {
      type: Number,
      default: 0
    },
    totalEpisodes: {
      type: Number,
      default: 0
    }
  },
  rating: {
    type: Number,
    min: 0,
    max: 10
  },
  favorite: {
    type: Boolean,
    default: false
  },
  notes: {
    type: String,
    maxlength: 1000
  },
  startedAt: {
    type: Date
  },
  completedAt: {
    type: Date
  },
  rewatching: {
    type: Boolean,
    default: false
  },
  rewatchCount: {
    type: Number,
    default: 0
  },
  reminderEnabled: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Compound index to ensure user can't add same series twice
watchlistSchema.index({ user: 1, series: 1 }, { unique: true });

module.exports = mongoose.model('Watchlist', watchlistSchema);
