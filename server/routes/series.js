const express = require('express');
const router = express.Router();
const Series = require('../models/Series');
const auth = require('../middleware/auth');
const { mockSeries } = require('../utils/mockData');

// @route   GET /api/series
// @desc    Get all series with filters
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { type, genre, status, search, limit = 20, page = 1 } = req.query;
    
    // Use mock data if DB not connected
    if (req.mockMode) {
      let filtered = [...req.mockData.series];
      
      if (type) filtered = filtered.filter(s => s.type === type);
      if (genre) filtered = filtered.filter(s => s.genres.includes(genre));
      if (status) filtered = filtered.filter(s => s.status === status);
      if (search) {
        const searchLower = search.toLowerCase();
        filtered = filtered.filter(s => 
          s.title.toLowerCase().includes(searchLower) || 
          s.description.toLowerCase().includes(searchLower)
        );
      }
      
      return res.json({
        series: filtered.slice(0, parseInt(limit)),
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(filtered.length / parseInt(limit)),
          totalItems: filtered.length
        },
        mockMode: true
      });
    }
    
    let query = {};
    
    if (type) query.type = type;
    if (status) query.status = status;
    if (genre) query.genres = { $in: [genre] };
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { synopsis: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }
    
    const series = await Series.find(query)
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit))
      .sort({ 'rating.average': -1, createdAt: -1 });
    
    const total = await Series.countDocuments(query);
    
    res.json({
      series,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)),
        totalItems: total
      }
    });
  } catch (error) {
    console.error('Get series error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   GET /api/series/:id
// @desc    Get series by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    // Use mock data if DB not connected
    if (req.mockMode) {
      const series = req.mockData.series.find(s => s._id === req.params.id);
      if (!series) {
        return res.status(404).json({ error: 'Series not found' });
      }
      return res.json({ series, mockMode: true });
    }
    
    const series = await Series.findById(req.params.id);
    
    if (!series) {
      return res.status(404).json({ error: 'Series not found' });
    }
    
    res.json({ series });
  } catch (error) {
    console.error('Get series by ID error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   POST /api/series
// @desc    Create new series (Admin only - for demo purposes, any authenticated user can create)
// @access  Private
router.post('/', auth, async (req, res) => {
  try {
    const seriesData = req.body;
    
    const series = new Series(seriesData);
    await series.save();
    
    res.status(201).json({
      message: 'Series created successfully',
      series
    });
  } catch (error) {
    console.error('Create series error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   PUT /api/series/:id
// @desc    Update series
// @access  Private
router.put('/:id', auth, async (req, res) => {
  try {
    const series = await Series.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true, runValidators: true }
    );
    
    if (!series) {
      return res.status(404).json({ error: 'Series not found' });
    }
    
    res.json({
      message: 'Series updated successfully',
      series
    });
  } catch (error) {
    console.error('Update series error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   GET /api/series/genres/all
// @desc    Get all available genres
// @access  Public
router.get('/genres/all', async (req, res) => {
  try {
    // Use mock data if DB not connected
    if (req.mockMode) {
      const genresSet = new Set();
      req.mockData.series.forEach(s => {
        s.genres.forEach(g => genresSet.add(g));
      });
      const genres = Array.from(genresSet).sort();
      return res.json({ genres, mockMode: true });
    }
    
    const genres = await Series.distinct('genres');
    res.json({ genres: genres.sort() });
  } catch (error) {
    console.error('Get genres error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
