const jwt = require('jsonwebtoken');
const User = require('../models/User');

const auth = async (req, res, next) => {
  try {
    // Get token from header
    const token = req.header('Authorization')?.replace('Bearer ', '');

    if (!token) {
      return res.status(401).json({ error: 'No authentication token, access denied' });
    }

    // Verify token
    const decoded = jwt.verify(
      token, 
      process.env.JWT_SECRET || 'your_super_secret_jwt_key_change_this_in_production_123456789'
    );
    
    // Check if this is a mock mode token
    const userIdStr = String(decoded.userId);
    if (userIdStr.startsWith('mock_')) {
      // Mock mode: don't require database user
      req.user = {
        _id: decoded.userId,
        id: decoded.userId,
        email: decoded.email || 'guest@mock.local',
        username: (decoded.email || 'guest').split('@')[0],
        avatar: 'https://api.jikan.moe/images/characters/1/67853.jpg'
      };
      req.userId = decoded.userId;
      req.isMockUser = true;
      return next();
    }

    // Real mode: find user in database
    const user = await User.findById(decoded.userId).select('-password');
    
    if (!user) {
      return res.status(401).json({ error: 'User not found' });
    }

    // Add user to request
    req.user = user;
    req.userId = decoded.userId;
    req.isMockUser = false;
    next();
  } catch (error) {
    console.error('Auth middleware error:', error.message);
    res.status(401).json({ error: 'Token is not valid' });
  }
};

module.exports = auth;
