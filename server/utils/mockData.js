// Mock data for when MongoDB is not connected

const mockSeries = [
  {
    _id: '1',
    title: 'Attack on Titan',
    type: 'anime',
    genres: ['Action', 'Drama', 'Fantasy'],
    description: 'Humans fight for survival against giant humanoid creatures called Titans.',
    totalEpisodes: 87,
    status: 'completed',
    rating: 9.0,
    releaseYear: 2013,
    poster: 'https://via.placeholder.com/300x450/FF6B6B/FFFFFF?text=Attack+on+Titan',
    banner: 'https://via.placeholder.com/1200x400/FF6B6B/FFFFFF?text=Attack+on+Titan',
    trailer: 'https://www.youtube.com/watch?v=example',
    studios: ['Wit Studio', 'MAPPA'],
    aiScore: 9.2,
    trending: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-01-01')
  },
  {
    _id: '2',
    title: 'Demon Slayer',
    type: 'anime',
    genres: ['Action', 'Adventure', 'Fantasy'],
    description: 'A boy becomes a demon slayer after his family is killed by demons.',
    totalEpisodes: 55,
    status: 'ongoing',
    rating: 8.8,
    releaseYear: 2019,
    poster: 'https://via.placeholder.com/300x450/4ECDC4/FFFFFF?text=Demon+Slayer',
    banner: 'https://via.placeholder.com/1200x400/4ECDC4/FFFFFF?text=Demon+Slayer',
    trailer: 'https://www.youtube.com/watch?v=example2',
    studios: ['ufotable'],
    aiScore: 8.9,
    trending: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-01-01')
  },
  {
    _id: '3',
    title: 'Stranger Things',
    type: 'tv',
    genres: ['Drama', 'Fantasy', 'Horror'],
    description: 'A group of kids uncover supernatural mysteries in their small town.',
    totalEpisodes: 42,
    status: 'ongoing',
    rating: 8.7,
    releaseYear: 2016,
    poster: 'https://via.placeholder.com/300x450/95E1D3/FFFFFF?text=Stranger+Things',
    banner: 'https://via.placeholder.com/1200x400/95E1D3/FFFFFF?text=Stranger+Things',
    trailer: 'https://www.youtube.com/watch?v=example3',
    studios: ['Netflix'],
    aiScore: 8.8,
    trending: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-01-01')
  },
  {
    _id: '4',
    title: 'My Hero Academia',
    type: 'anime',
    genres: ['Action', 'Adventure', 'Comedy'],
    description: 'A boy without superpowers dreams of becoming a hero.',
    totalEpisodes: 138,
    status: 'ongoing',
    rating: 8.5,
    releaseYear: 2016,
    poster: 'https://via.placeholder.com/300x450/F38181/FFFFFF?text=My+Hero+Academia',
    banner: 'https://via.placeholder.com/1200x400/F38181/FFFFFF?text=My+Hero+Academia',
    trailer: 'https://www.youtube.com/watch?v=example4',
    studios: ['Bones'],
    aiScore: 8.6,
    trending: false,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-01-01')
  },
  {
    _id: '5',
    title: 'Breaking Bad',
    type: 'tv',
    genres: ['Crime', 'Drama', 'Thriller'],
    description: 'A chemistry teacher turns to manufacturing drugs after a cancer diagnosis.',
    totalEpisodes: 62,
    status: 'completed',
    rating: 9.5,
    releaseYear: 2008,
    poster: 'https://via.placeholder.com/300x450/AA96DA/FFFFFF?text=Breaking+Bad',
    banner: 'https://via.placeholder.com/1200x400/AA96DA/FFFFFF?text=Breaking+Bad',
    trailer: 'https://www.youtube.com/watch?v=example5',
    studios: ['AMC'],
    aiScore: 9.6,
    trending: false,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-01-01')
  },
  {
    _id: '6',
    title: 'One Piece',
    type: 'anime',
    genres: ['Action', 'Adventure', 'Comedy'],
    description: 'A young pirate searches for the ultimate treasure to become Pirate King.',
    totalEpisodes: 1085,
    status: 'ongoing',
    rating: 8.9,
    releaseYear: 1999,
    poster: 'https://via.placeholder.com/300x450/FCBAD3/FFFFFF?text=One+Piece',
    banner: 'https://via.placeholder.com/1200x400/FCBAD3/FFFFFF?text=One+Piece',
    trailer: 'https://www.youtube.com/watch?v=example6',
    studios: ['Toei Animation'],
    aiScore: 9.0,
    trending: true,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-01-01')
  }
];

const mockClubs = [
  {
    _id: '1',
    name: 'Shonen Fans United',
    description: 'For fans of action-packed shonen anime!',
    category: 'anime',
    memberCount: 1250,
    isPrivate: false,
    banner: 'https://via.placeholder.com/1200x300/FF6B6B/FFFFFF?text=Shonen+Fans',
    createdAt: new Date('2023-01-01')
  },
  {
    _id: '2',
    name: 'Sci-Fi TV Lovers',
    description: 'Discussing the best sci-fi TV series',
    category: 'tv',
    memberCount: 890,
    isPrivate: false,
    banner: 'https://via.placeholder.com/1200x300/4ECDC4/FFFFFF?text=Sci-Fi+TV',
    createdAt: new Date('2023-01-01')
  }
];

const mockReviews = [
  {
    _id: '1',
    seriesId: '1',
    seriesTitle: 'Attack on Titan',
    userId: 'user1',
    username: 'AnimeFan2024',
    rating: 9,
    title: 'A Masterpiece of Storytelling',
    content: 'Attack on Titan delivers an epic story with incredible plot twists and character development. The animation quality is top-notch and the soundtrack is unforgettable.',
    hasSpoilers: false,
    upvotes: 145,
    downvotes: 8,
    createdAt: new Date('2023-06-15')
  },
  {
    _id: '2',
    seriesId: '2',
    seriesTitle: 'Demon Slayer',
    userId: 'user2',
    username: 'OtakuMaster',
    rating: 8,
    title: 'Beautiful Animation',
    content: 'The animation in Demon Slayer is absolutely stunning. Every fight scene is a visual feast. The story is engaging, though somewhat predictable at times.',
    hasSpoilers: false,
    upvotes: 98,
    downvotes: 12,
    createdAt: new Date('2023-07-20')
  }
];

module.exports = {
  mockSeries,
  mockClubs,
  mockReviews
};
