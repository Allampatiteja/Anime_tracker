const express = require('express');
const router = express.Router();
const Review = require('../models/Review');
const Series = require('../models/Series');
const auth = require('../middleware/auth');

// @route   GET /api/reviews
// @desc    Get reviews (with filters)
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { seriesId, userId, limit = 10, page = 1 } = req.query;
    
    let query = {};
    if (seriesId) query.series = seriesId;
    if (userId) query.user = userId;
    
    const reviews = await Review.find(query)
      .populate('user', 'username avatar')
      .populate('series', 'title coverImage')
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit))
      .sort({ 'helpful.count': -1, createdAt: -1 });
    
    const total = await Review.countDocuments(query);
    
    res.json({
      reviews,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)),
        totalItems: total
      }
    });
  } catch (error) {
    console.error('Get reviews error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   POST /api/reviews
// @desc    Create a review
// @access  Private
router.post('/', auth, async (req, res) => {
  try {
    const { seriesId, title, content, ratings, containsSpoilers, episodesWatched } = req.body;
    
    // Check if series exists
    const series = await Series.findById(seriesId);
    if (!series) {
      return res.status(404).json({ error: 'Series not found' });
    }
    
    // Check if user already reviewed this series
    const existing = await Review.findOne({ user: req.userId, series: seriesId });
    if (existing) {
      return res.status(400).json({ error: 'You have already reviewed this series' });
    }
    
    const review = new Review({
      user: req.userId,
      series: seriesId,
      title,
      content,
      ratings,
      containsSpoilers,
      episodesWatched
    });
    
    await review.save();
    await review.populate('user', 'username avatar');
    await review.populate('series', 'title coverImage');
    
    res.status(201).json({
      message: 'Review created successfully',
      review
    });
  } catch (error) {
    console.error('Create review error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   PUT /api/reviews/:id
// @desc    Update review
// @access  Private
router.put('/:id', auth, async (req, res) => {
  try {
    const review = await Review.findOne({ _id: req.params.id, user: req.userId });
    
    if (!review) {
      return res.status(404).json({ error: 'Review not found' });
    }
    
    const { title, content, ratings, containsSpoilers, episodesWatched } = req.body;
    
    if (title) review.title = title;
    if (content) review.content = content;
    if (ratings) review.ratings = { ...review.ratings, ...ratings };
    if (containsSpoilers !== undefined) review.containsSpoilers = containsSpoilers;
    if (episodesWatched) review.episodesWatched = episodesWatched;
    
    review.updatedAt = Date.now();
    await review.save();
    
    res.json({
      message: 'Review updated successfully',
      review
    });
  } catch (error) {
    console.error('Update review error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   POST /api/reviews/:id/helpful
// @desc    Mark review as helpful
// @access  Private
router.post('/:id/helpful', auth, async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    
    if (!review) {
      return res.status(404).json({ error: 'Review not found' });
    }
    
    // Remove from unhelpful if exists
    review.unhelpful.users = review.unhelpful.users.filter(u => u.toString() !== req.userId);
    
    // Toggle helpful
    const helpfulIndex = review.helpful.users.findIndex(u => u.toString() === req.userId);
    if (helpfulIndex > -1) {
      review.helpful.users.splice(helpfulIndex, 1);
    } else {
      review.helpful.users.push(req.userId);
    }
    
    review.helpful.count = review.helpful.users.length;
    review.unhelpful.count = review.unhelpful.users.length;
    await review.save();
    
    res.json({ message: 'Review marked', review });
  } catch (error) {
    console.error('Mark helpful error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   DELETE /api/reviews/:id
// @desc    Delete review
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const result = await Review.findOneAndDelete({
      _id: req.params.id,
      user: req.userId
    });
    
    if (!result) {
      return res.status(404).json({ error: 'Review not found' });
    }
    
    res.json({ message: 'Review deleted successfully' });
  } catch (error) {
    console.error('Delete review error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
