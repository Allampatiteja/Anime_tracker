const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

// Import models
const Series = require('./models/Series');
const User = require('./models/User');
const Club = require('./models/Club');
const Review = require('./models/Review');

const sampleSeries = [
  {
    title: 'Demon Slayer',
    description: 'A young man\'s sister is turned into a demon, spurring him on a demon slayer journey.',
    genre: ['Action', 'Supernatural', 'Adventure'],
    rating: { average: 9.2, count: 50000 },
    poster: 'https://api.jikan.moe/images/anime/38/102335.jpg',
    episodes: 44,
    status: 'Ongoing',
    aiScore: 9.2
  },
  {
    title: 'Jujutsu Kaisen',
    description: 'A high schooler swallows a cursed finger and joins a secret organization.',
    genre: ['Action', 'Supernatural', 'School'],
    rating: { average: 8.8, count: 45000 },
    poster: 'https://api.jikan.moe/images/anime/33/113019.jpg',
    episodes: 47,
    status: 'Ongoing',
    aiScore: 8.8
  },
  {
    title: 'Attack on Titan',
    description: 'Humanity fights for survival against giant humanoid creatures called titans.',
    genre: ['Action', 'Adventure', 'Dark'],
    rating: { average: 9.0, count: 55000 },
    poster: 'https://api.jikan.moe/images/anime/16/21002.jpg',
    episodes: 139,
    status: 'Completed',
    aiScore: 9.0
  },
  {
    title: 'My Hero Academia',
    description: 'A boy born without superpowers dreams of becoming a superhero.',
    genre: ['Action', 'School', 'Superhero'],
    rating: { average: 8.5, count: 48000 },
    poster: 'https://api.jikan.moe/images/anime/31/108791.jpg',
    episodes: 113,
    status: 'Ongoing',
    aiScore: 8.5
  },
  {
    title: 'Death Note',
    description: 'A student finds a notebook that can kill anyone whose name is written in it.',
    genre: ['Psychological', 'Thriller', 'Supernatural'],
    rating: { average: 8.9, count: 60000 },
    poster: 'https://api.jikan.moe/images/anime/37/30276.jpg',
    episodes: 37,
    status: 'Completed',
    aiScore: 8.9
  },
  {
    title: 'Naruto',
    description: 'A young ninja seeks recognition and dreams of becoming a Hokage.',
    genre: ['Action', 'Adventure', 'Ninja'],
    rating: { average: 8.2, count: 70000 },
    poster: 'https://api.jikan.moe/images/anime/28/25005.jpg',
    episodes: 220,
    status: 'Completed',
    aiScore: 8.2
  }
];

const sampleUsers = [
  {
    username: 'anime_lover',
    email: 'user@example.com',
    password: 'hashed_password_123',
    profilePicture: 'https://api.jikan.moe/images/characters/1/67853.jpg',
    bio: 'Anime enthusiast and collector'
  },
  {
    username: 'manga_king',
    email: 'manga@example.com',
    password: 'hashed_password_456',
    profilePicture: 'https://api.jikan.moe/images/characters/2/43141.jpg',
    bio: 'Love manga and anime series'
  }
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/anime_tracker';
    console.log('Connecting to MongoDB...');
    
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('✅ Connected to MongoDB');
    
    // Clear existing data
    console.log('Clearing existing data...');
    await Series.deleteMany({});
    await User.deleteMany({});
    await Club.deleteMany({});
    await Review.deleteMany({});
    
    // Seed series
    console.log('Seeding series data...');
    const series = await Series.insertMany(sampleSeries);
    console.log(`✅ Inserted ${series.length} series`);
    
    // Seed users
    console.log('Seeding user data...');
    const users = await User.insertMany(sampleUsers);
    console.log(`✅ Inserted ${users.length} users`);
    
    // Create sample club
    console.log('Creating sample club...');
    const club = await Club.create({
      name: 'Anime Lovers United',
      description: 'A community for anime enthusiasts',
      coverImage: 'https://api.jikan.moe/images/anime/38/102335.jpg',
      members: users.map(u => u._id),
      admin: users[0]._id
    });
    console.log(`✅ Created club: ${club.name}`);
    
    // Create sample reviews
    console.log('Creating sample reviews...');
    const review = await Review.create({
      seriesId: series[0]._id,
      userId: users[0]._id,
      rating: 9,
      comment: 'Amazing anime! Highly recommend.',
      likes: 5
    });
    console.log(`✅ Created review for ${series[0].title}`);
    
    console.log('');
    console.log('✅ Database seeding completed!');
    console.log(`   - ${series.length} series added`);
    console.log(`   - ${users.length} users added`);
    console.log(`   - 1 club created`);
    console.log(`   - 1 review created`);
    console.log('');
    console.log('You can now start your server: npm start');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    process.exit(1);
  }
}

// Run seeding
seedDatabase();
