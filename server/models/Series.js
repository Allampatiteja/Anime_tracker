const mongoose = require('mongoose');

const seriesSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  alternativeTitles: [{
    type: String
  }],
  type: {
    type: String,
    enum: ['anime', 'tv-series', 'movie'],
    required: true
  },
  synopsis: {
    type: String,
    required: true
  },
  genres: [{
    type: String,
    required: true
  }],
  coverImage: {
    type: String,
    required: true
  },
  bannerImage: {
    type: String
  },
  totalEpisodes: {
    type: Number,
    default: 0
  },
  duration: {
    type: Number, // in minutes
    default: 24
  },
  status: {
    type: String,
    enum: ['ongoing', 'completed', 'upcoming', 'hiatus'],
    default: 'ongoing'
  },
  releaseDate: {
    type: Date
  },
  endDate: {
    type: Date
  },
  rating: {
    average: {
      type: Number,
      default: 0,
      min: 0,
      max: 10
    },
    count: {
      type: Number,
      default: 0
    }
  },
  studio: {
    type: String
  },
  streamingPlatforms: [{
    name: String,
    url: String
  }],
  trailer: {
    type: String
  },
  tags: [{
    type: String
  }],
  ageRating: {
    type: String,
    enum: ['G', 'PG', 'PG-13', 'R', 'R+', 'Rx']
  },
  externalIds: {
    malId: String,
    anilistId: String,
    tmdbId: String,
    imdbId: String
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

// Index for search functionality
seriesSchema.index({ title: 'text', synopsis: 'text', tags: 'text' });

module.exports = mongoose.model('Series', seriesSchema);
