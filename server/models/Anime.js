const mongoose = require('mongoose');

// Anime model extends Series with anime-specific fields
const animeSchema = new mongoose.Schema({
  series: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Series',
    required: true
  },
  japaneseTitle: {
    type: String
  },
  romajiTitle: {
    type: String
  },
  season: {
    type: String,
    enum: ['winter', 'spring', 'summer', 'fall']
  },
  seasonYear: {
    type: Number
  },
  episodes: [{
    number: {
      type: Number,
      required: true
    },
    title: {
      type: String
    },
    airDate: {
      type: Date
    },
    duration: {
      type: Number // in minutes
    },
    summary: {
      type: String
    },
    thumbnail: {
      type: String
    }
  }],
  source: {
    type: String,
    enum: ['manga', 'light-novel', 'visual-novel', 'game', 'original', 'other']
  },
  studios: [{
    type: String
  }],
  producers: [{
    type: String
  }],
  licensors: [{
    type: String
  }],
  broadcast: {
    day: {
      type: String,
      enum: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']
    },
    time: {
      type: String // Format: "HH:MM"
    },
    timezone: {
      type: String,
      default: 'JST'
    }
  },
  openingThemes: [{
    title: String,
    artist: String,
    episodes: String // e.g., "1-13"
  }],
  endingThemes: [{
    title: String,
    artist: String,
    episodes: String
  }],
  characters: [{
    name: String,
    role: {
      type: String,
      enum: ['main', 'supporting', 'background']
    },
    voiceActor: String,
    image: String
  }],
  relatedAnime: [{
    animeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Series'
    },
    relation: {
      type: String,
      enum: ['sequel', 'prequel', 'alternative', 'spin-off', 'summary', 'side-story', 'other']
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

module.exports = mongoose.model('Anime', animeSchema);
