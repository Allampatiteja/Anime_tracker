const mongoose = require('mongoose');
const { mockSeries, mockClubs, mockReviews } = require('../utils/mockData');

// Middleware to handle mock mode when DB is not connected
const mockDataMiddleware = (req, res, next) => {
  req.mockMode = !mongoose.connection.readyState || mongoose.connection.readyState !== 1;
  req.mockData = {
    series: mockSeries,
    clubs: mockClubs,
    reviews: mockReviews
  };
  next();
};

module.exports = mockDataMiddleware;
