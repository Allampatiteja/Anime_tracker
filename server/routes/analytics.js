const express = require('express');
const router = express.Router();
const Watchlist = require('../models/Watchlist');
const auth = require('../middleware/auth');

// @route   GET /api/analytics/dashboard
// @desc    Get user's analytics dashboard data
// @access  Private
router.get('/dashboard', auth, async (req, res) => {
  try {
    const watchlist = await Watchlist.find({ user: req.userId }).populate('series');
    
    // Calculate basic stats
    const totalSeries = watchlist.length;
    const totalEpisodesWatched = watchlist.reduce((sum, item) => sum + item.progress.currentEpisode, 0);
    
    // Calculate total watch time (assuming average 24 min per episode)
    const totalMinutesWatched = watchlist.reduce((sum, item) => {
      const episodeDuration = item.series.duration || 24;
      return sum + (item.progress.currentEpisode * episodeDuration);
    }, 0);
    
    const totalHoursWatched = Math.round(totalMinutesWatched / 60);
    
    // Status distribution
    const statusDistribution = {
      watching: watchlist.filter(w => w.status === 'watching').length,
      completed: watchlist.filter(w => w.status === 'completed').length,
      planToWatch: watchlist.filter(w => w.status === 'plan-to-watch').length,
      onHold: watchlist.filter(w => w.status === 'on-hold').length,
      dropped: watchlist.filter(w => w.status === 'dropped').length
    };
    
    // Genre distribution
    const genreCount = new Map();
    watchlist.forEach(item => {
      if (item.series.genres) {
        item.series.genres.forEach(genre => {
          genreCount.set(genre, (genreCount.get(genre) || 0) + 1);
        });
      }
    });
    
    const genreDistribution = Array.from(genreCount.entries())
      .map(([genre, count]) => ({ genre, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);
    
    // Average rating
    const ratedItems = watchlist.filter(w => w.rating);
    const averageRating = ratedItems.length > 0
      ? (ratedItems.reduce((sum, w) => sum + w.rating, 0) / ratedItems.length).toFixed(2)
      : 0;
    
    // Completion rate
    const completionRate = totalSeries > 0
      ? ((statusDistribution.completed / totalSeries) * 100).toFixed(1)
      : 0;
    
    // Monthly activity (last 12 months)
    const monthlyActivity = [];
    const now = new Date();
    for (let i = 11; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const nextMonth = new Date(now.getFullYear(), now.getMonth() - i + 1, 1);
      
      const count = watchlist.filter(item => {
        const updatedAt = new Date(item.updatedAt);
        return updatedAt >= date && updatedAt < nextMonth;
      }).length;
      
      monthlyActivity.push({
        month: date.toLocaleString('default', { month: 'short', year: 'numeric' }),
        count
      });
    }
    
    // Top rated series
    const topRated = watchlist
      .filter(w => w.rating)
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 5)
      .map(w => ({
        title: w.series.title,
        rating: w.rating,
        coverImage: w.series.coverImage
      }));
    
    // Recent activity
    const recentActivity = watchlist
      .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
      .slice(0, 10)
      .map(w => ({
        series: w.series.title,
        status: w.status,
        progress: `${w.progress.currentEpisode}/${w.progress.totalEpisodes}`,
        updatedAt: w.updatedAt
      }));
    
    res.json({
      overview: {
        totalSeries,
        totalEpisodesWatched,
        totalHoursWatched,
        averageRating,
        completionRate: parseFloat(completionRate)
      },
      statusDistribution,
      genreDistribution,
      monthlyActivity,
      topRated,
      recentActivity
    });
  } catch (error) {
    console.error('Get analytics error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   GET /api/analytics/year-in-review
// @desc    Get year in review statistics
// @access  Private
router.get('/year-in-review', auth, async (req, res) => {
  try {
    const { year = new Date().getFullYear() } = req.query;
    
    const startDate = new Date(year, 0, 1);
    const endDate = new Date(year, 11, 31, 23, 59, 59);
    
    const watchlist = await Watchlist.find({
      user: req.userId,
      updatedAt: { $gte: startDate, $lte: endDate }
    }).populate('series');
    
    const completedThisYear = watchlist.filter(w => 
      w.status === 'completed' && 
      new Date(w.completedAt) >= startDate && 
      new Date(w.completedAt) <= endDate
    );
    
    const totalEpisodes = completedThisYear.reduce((sum, w) => sum + w.progress.currentEpisode, 0);
    
    const totalHours = Math.round(completedThisYear.reduce((sum, w) => {
      const duration = w.series.duration || 24;
      return sum + (w.progress.currentEpisode * duration);
    }, 0) / 60);
    
    // Most watched genre
    const genreCount = new Map();
    completedThisYear.forEach(item => {
      item.series.genres?.forEach(genre => {
        genreCount.set(genre, (genreCount.get(genre) || 0) + 1);
      });
    });
    
    const topGenre = Array.from(genreCount.entries())
      .sort((a, b) => b[1] - a[1])[0];
    
    res.json({
      year: parseInt(year),
      seriesCompleted: completedThisYear.length,
      totalEpisodes,
      totalHours,
      topGenre: topGenre ? { genre: topGenre[0], count: topGenre[1] } : null,
      favoritesSeries: completedThisYear
        .filter(w => w.favorite)
        .map(w => ({
          title: w.series.title,
          coverImage: w.series.coverImage
        }))
    });
  } catch (error) {
    console.error('Get year in review error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
