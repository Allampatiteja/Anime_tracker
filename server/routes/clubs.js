const express = require('express');
const router = express.Router();
const Club = require('../models/Club');
const auth = require('../middleware/auth');

// @route   GET /api/clubs
// @desc    Get all clubs
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { category, search, limit = 20, page = 1 } = req.query;
    
    let query = { privacy: 'public' };
    
    if (category) query.category = category;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }
    
    const clubs = await Club.find(query)
      .populate('creator', 'username avatar')
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit))
      .sort({ memberCount: -1, createdAt: -1 });
    
    const total = await Club.countDocuments(query);
    
    res.json({
      clubs,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)),
        totalItems: total
      }
    });
  } catch (error) {
    console.error('Get clubs error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   GET /api/clubs/:id
// @desc    Get club by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const club = await Club.findById(req.params.id)
      .populate('creator', 'username avatar')
      .populate('moderators', 'username avatar')
      .populate('members.user', 'username avatar');
    
    if (!club) {
      return res.status(404).json({ error: 'Club not found' });
    }
    
    res.json({ club });
  } catch (error) {
    console.error('Get club error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   POST /api/clubs
// @desc    Create new club
// @access  Private
router.post('/', auth, async (req, res) => {
  try {
    const { name, description, category, tags, privacy } = req.body;
    
    const club = new Club({
      name,
      description,
      category,
      tags,
      privacy,
      creator: req.userId,
      moderators: [req.userId],
      members: [{ user: req.userId }],
      memberCount: 1
    });
    
    await club.save();
    await club.populate('creator', 'username avatar');
    
    res.status(201).json({
      message: 'Club created successfully',
      club
    });
  } catch (error) {
    console.error('Create club error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   POST /api/clubs/:id/join
// @desc    Join a club
// @access  Private
router.post('/:id/join', auth, async (req, res) => {
  try {
    const club = await Club.findById(req.params.id);
    
    if (!club) {
      return res.status(404).json({ error: 'Club not found' });
    }
    
    // Check if already a member
    const isMember = club.members.some(m => m.user.toString() === req.userId);
    if (isMember) {
      return res.status(400).json({ error: 'Already a member of this club' });
    }
    
    club.members.push({ user: req.userId });
    club.memberCount = club.members.length;
    await club.save();
    
    // Emit socket event for real-time update
    const io = req.app.get('io');
    io.to(`club-${club._id}`).emit('member-joined', {
      clubId: club._id,
      userId: req.userId
    });
    
    res.json({ message: 'Joined club successfully', club });
  } catch (error) {
    console.error('Join club error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   POST /api/clubs/:id/leave
// @desc    Leave a club
// @access  Private
router.post('/:id/leave', auth, async (req, res) => {
  try {
    const club = await Club.findById(req.params.id);
    
    if (!club) {
      return res.status(404).json({ error: 'Club not found' });
    }
    
    // Can't leave if creator
    if (club.creator.toString() === req.userId) {
      return res.status(400).json({ error: 'Club creator cannot leave. Transfer ownership first.' });
    }
    
    club.members = club.members.filter(m => m.user.toString() !== req.userId);
    club.memberCount = club.members.length;
    await club.save();
    
    res.json({ message: 'Left club successfully' });
  } catch (error) {
    console.error('Leave club error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
