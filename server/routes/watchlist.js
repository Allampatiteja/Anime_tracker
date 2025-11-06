const express = require('express');
const router = express.Router();
const Watchlist = require('../models/Watchlist');
const Series = require('../models/Series');
const auth = require('../middleware/auth');

// @route   GET /api/watchlist
// @desc    Get user's watchlist
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const { status } = req.query;
    
    // Mock mode: return empty array but signal mock mode
    if (req.isMockUser) {
      console.log(`[Watchlist] Getting watchlist for mock user`);
      return res.json({ 
        watchlist: [],
        mockMode: true,
        message: 'Mock mode enabled - watchlist stored in backend'
      });
    }
    
    let query = { user: req.userId };
    if (status) query.status = status;
    
    const watchlist = await Watchlist.find(query)
      .populate('series')
      .sort({ updatedAt: -1 });
    
    console.log(`[Watchlist] Retrieved ${watchlist.length} items for user ${req.userId}`);
    
    res.json({ watchlist });
  } catch (error) {
    console.error('Get watchlist error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   POST /api/watchlist
// @desc    Add anime from Jikan API to watchlist
// @access  Private
router.post('/', auth, async (req, res) => {
  try {
    const { seriesId, status = 'plan-to-watch', title, image, genres, totalEpisodes, rating, synopsis, year } = req.body;
    
    console.log(`[Watchlist] Adding "${title}" (ID: ${seriesId}) - Mock: ${req.isMockUser}`);
    
    // For mock users, still try to save to DB if available, otherwise return mock
    if (req.isMockUser) {
      try {
        // Try to create series record from Jikan data
        const seriesRecord = new Series({
          _id: seriesId,
          title,
          coverImage: image || '/placeholder.png',
          genres: genres || [],
          rating: rating || 0,
          totalEpisodes: totalEpisodes || null,
          synopsis: synopsis || 'No description available',
          status: 'ongoing',
          type: 'TV'
        });
        
        await seriesRecord.save();
        console.log(`[Watchlist] Created series in DB: ${title}`);
        
        // Create watchlist item
        const watchlistItem = new Watchlist({
          user: req.userId,
          series: seriesId,
          status,
          progress: {
            currentEpisode: 0,
            totalEpisodes: totalEpisodes || null
          }
        });
        
        await watchlistItem.save();
        await watchlistItem.populate('series');
        
        return res.status(201).json({
          message: 'Added to watchlist',
          watchlistItem
        });
      } catch (dbError) {
        // If DB not available, return mock response
        console.log(`[Watchlist] DB not available in mock mode, returning mock response`);
        const mockId = `mock_${Date.now()}`;
        return res.status(201).json({
          message: 'Added to watchlist (mock mode)',
          watchlistItem: {
            _id: mockId,
            user: req.userId,
            series: {
              _id: seriesId,
              title: title || 'Unknown',
              coverImage: image || '/placeholder.png',
              genres: genres || [],
              rating: rating || 0,
              totalEpisodes: totalEpisodes || null
            },
            status: status,
            progress: {
              currentEpisode: 0,
              totalEpisodes: totalEpisodes || null
            },
            rating: null,
            favorite: false
          }
        });
      }
    }

    // Real mode: create series and watchlist
    let seriesRecord = await Series.findById(seriesId).catch(() => null);
    
    if (!seriesRecord) {
      // Create new series from Jikan data
      seriesRecord = new Series({
        _id: seriesId,
        title,
        coverImage: image || '/placeholder.png',
        genres: genres || [],
        rating: rating || 0,
        totalEpisodes: totalEpisodes || null,
        synopsis: synopsis || 'No description available',
        status: 'ongoing',
        type: 'TV'
      });
      await seriesRecord.save();
      console.log(`[Watchlist] Created new series: ${title}`);
    }
    
    // Check if already in watchlist
    const existing = await Watchlist.findOne({ user: req.userId, series: seriesId });
    if (existing) {
      return res.status(400).json({ error: 'Series already in watchlist' });
    }
    
    // Create watchlist item
    const watchlistItem = new Watchlist({
      user: req.userId,
      series: seriesId,
      status,
      progress: {
        currentEpisode: 0,
        totalEpisodes: totalEpisodes || seriesRecord.totalEpisodes || null
      }
    });
    
    await watchlistItem.save();
    await watchlistItem.populate('series');
    
    console.log(`[Watchlist] Added successfully: ${title}`);
    
    res.status(201).json({
      message: 'Added to watchlist',
      watchlistItem
    });
  } catch (error) {
    console.error('[Watchlist] POST error:', error);
    res.status(500).json({ error: 'Server error: ' + error.message });
  }
});

// @route   PUT /api/watchlist/:id
// @desc    Update watchlist item
// @access  Private
router.put('/:id', auth, async (req, res) => {
  try {
    const { status, currentEpisode, rating, notes, favorite } = req.body;
    
    const watchlistItem = await Watchlist.findOne({
      _id: req.params.id,
      user: req.userId
    });
    
    if (!watchlistItem) {
      return res.status(404).json({ error: 'Watchlist item not found' });
    }
    
    if (status) watchlistItem.status = status;
    if (currentEpisode !== undefined) watchlistItem.progress.currentEpisode = currentEpisode;
    if (rating !== undefined) watchlistItem.rating = rating;
    if (notes !== undefined) watchlistItem.notes = notes;
    if (favorite !== undefined) watchlistItem.favorite = favorite;
    
    // Set completion date if status is completed
    if (status === 'completed' && !watchlistItem.completedAt) {
      watchlistItem.completedAt = Date.now();
    }
    
    // Set started date if watching for first time
    if (status === 'watching' && !watchlistItem.startedAt) {
      watchlistItem.startedAt = Date.now();
    }
    
    watchlistItem.updatedAt = Date.now();
    await watchlistItem.save();
    await watchlistItem.populate('series');
    
    res.json({
      message: 'Watchlist updated',
      watchlistItem
    });
  } catch (error) {
    console.error('Update watchlist error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   DELETE /api/watchlist/:id
// @desc    Remove from watchlist
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const result = await Watchlist.findOneAndDelete({
      _id: req.params.id,
      user: req.userId
    });
    
    if (!result) {
      return res.status(404).json({ error: 'Watchlist item not found' });
    }
    
    res.json({ message: 'Removed from watchlist' });
  } catch (error) {
    console.error('Delete watchlist error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   GET /api/watchlist/stats
// @desc    Get watchlist statistics
// @access  Private
router.get('/stats', auth, async (req, res) => {
  try {
    const watchlist = await Watchlist.find({ user: req.userId }).populate('series');
    
    const stats = {
      totalSeries: watchlist.length,
      watching: watchlist.filter(w => w.status === 'watching').length,
      completed: watchlist.filter(w => w.status === 'completed').length,
      planToWatch: watchlist.filter(w => w.status === 'plan-to-watch').length,
      onHold: watchlist.filter(w => w.status === 'on-hold').length,
      dropped: watchlist.filter(w => w.status === 'dropped').length,
      totalEpisodesWatched: watchlist.reduce((sum, w) => sum + w.progress.currentEpisode, 0),
      averageRating: watchlist.filter(w => w.rating).reduce((sum, w, _, arr) => sum + w.rating / arr.length, 0)
    };
    
    res.json({ stats });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
