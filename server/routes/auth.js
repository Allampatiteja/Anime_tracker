const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const auth = require('../middleware/auth');

// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public
router.post('/register', [
  body('username').trim().isLength({ min: 3 }).withMessage('Username must be at least 3 characters'),
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
], async (req, res) => {
  try {
    // Validate input
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, email, password } = req.body;

    // Mock mode registration (for testing without MongoDB)
    if (req.mockMode) {
      const token = jwt.sign(
        { userId: `mock_${Date.now()}`, email },
        process.env.JWT_SECRET || 'your_super_secret_jwt_key_change_this_in_production_123456789',
        { expiresIn: '7d' }
      );

      return res.status(201).json({
        message: 'User registered successfully',
        token,
        user: {
          id: `mock_${Date.now()}`,
          username,
          email,
          avatar: 'https://api.jikan.moe/images/characters/1/67853.jpg'
        }
      });
    }

    // Real database registration
    // Check if user already exists
    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists with this email or username' });
    }

    // Create new user
    const user = new User({
      username,
      email,
      password
    });

    await user.save();

    // Create JWT token
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        avatar: user.avatar
      }
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ error: 'Server error during registration' });
  }
});

// @route   POST /api/auth/login
// @desc    Login user
// @access  Public
router.post('/login', [
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('password').notEmpty().withMessage('Password is required')
], async (req, res) => {
  try {
    // Validate input
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    // Mock mode authentication (for testing without MongoDB)
    if (req.mockMode) {
      // Accept any email/password combination for testing
      const token = jwt.sign(
        { userId: `mock_${Date.now()}`, email },
        process.env.JWT_SECRET || 'your_super_secret_jwt_key_change_this_in_production_123456789',
        { expiresIn: '7d' }
      );

      return res.json({
        token,
        user: {
          id: `mock_${Date.now()}`,
          email,
          username: email.split('@')[0],
          avatar: 'https://api.jikan.moe/images/characters/1/67853.jpg'
        }
      });
    }

    // Real database authentication
    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    // Update last active
    user.lastActive = Date.now();
    await user.save();

    // Create JWT token
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        avatar: user.avatar,
        preferences: user.preferences
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Server error during login' });
  }
});

// @route   GET /api/auth/me
// @desc    Get current user
// @access  Private
router.get('/me', auth, async (req, res) => {
  try {
    // Mock mode: return mock user directly
    if (req.isMockUser) {
      return res.json({ 
        user: {
          id: req.user._id,
          email: req.user.email,
          username: req.user.username,
          avatar: req.user.avatar,
          bio: 'Anime enthusiast',
          preferences: { theme: 'dark', language: 'en' },
          favoriteGenres: [],
          joinedClubs: []
        }
      });
    }

    // Real mode: get user from database
    const user = await User.findById(req.userId)
      .select('-password')
      .populate('joinedClubs', 'name avatar');
    
    res.json({ user });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   PUT /api/auth/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', auth, async (req, res) => {
  try {
    const { username, bio, avatar, preferences, favoriteGenres } = req.body;
    
    // Mock mode: return success but don't save (no database)
    if (req.isMockUser) {
      return res.json({ 
        message: 'Profile updated successfully (mock mode)',
        user: {
          id: req.user._id,
          username: username || req.user.username,
          email: req.user.email,
          avatar: avatar || req.user.avatar,
          bio: bio || 'Anime enthusiast',
          preferences: preferences || { theme: 'dark', language: 'en' },
          favoriteGenres: favoriteGenres || []
        }
      });
    }
    
    // Real mode: update in database
    const user = await User.findById(req.userId);
    
    if (username) user.username = username;
    if (bio !== undefined) user.bio = bio;
    if (avatar) user.avatar = avatar;
    if (preferences) user.preferences = { ...user.preferences, ...preferences };
    if (favoriteGenres) user.favoriteGenres = favoriteGenres;
    
    await user.save();
    
    res.json({ 
      message: 'Profile updated successfully',
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        avatar: user.avatar,
        bio: user.bio,
        preferences: user.preferences,
        favoriteGenres: user.favoriteGenres
      }
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
