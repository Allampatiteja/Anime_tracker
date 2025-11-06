const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

const mockRecommendations = [
  { _id: 'mock_1', title: 'Attack on Titan', rating: 9.0, genres: ['Action'], image: 'https://cdn.myanimelist.net/images/anime/10/47347.jpg' },
  { _id: 'mock_2', title: 'Death Note', rating: 9.0, genres: ['Psychological'], image: 'https://cdn.myanimelist.net/images/anime/9/9453.jpg' },
  { _id: 'mock_3', title: 'Demon Slayer', rating: 8.8, genres: ['Action'], image: 'https://cdn.myanimelist.net/images/anime/109/267215.jpg' }
];

router.get('/', auth, (req, res) => {
  res.json({ recommendations: mockRecommendations });
});

module.exports = router;
