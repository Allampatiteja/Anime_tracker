# 🎬 Anime & TV Series Tracker# 🎬 Anime & TV Series Tracker# 🎬 Anime & TV Series Tracker - Complete Guide



A full-stack MERN application that lets you explore, track, and get AI-powered recommendations for anime and TV series using the **Jikan API**.



---A full-stack application for tracking anime and TV series with personalized recommendations powered by AI.**Version:** 1.0  



## ✨ Features**Last Updated:** November 5, 2025  



### 🔐 Authentication## ✨ Features**Status:** ✅ Production Ready

- User login/register with JWT tokens

- Mock mode support (no database required for demo)

- Secure authentication with role-based access

- **Browse Anime**: Explore thousands of anime from the Jikan API with real images and details---

### 📺 Explore Series

- Browse trending anime from **Jikan API**- **Watchlist Management**: Add, remove, and organize your watchlist by status

- Search by title, genre, and type

- Add anime to your personal watchlist- **AI Recommendations**: Get personalized anime recommendations based on your watchlist  ## 📋 Quick Navigation

- Real images and anime metadata

- **User Authentication**: Register and login with JWT-based authentication

### 📋 Watchlist Management

- Add/remove anime from watchlist- **Mock Mode**: Works without MongoDB - perfect for testing and development- [Quick Start](#quick-start) - Get running in 5 minutes

- Track viewing progress (episodes watched)

- Rate anime and write notes- **Responsive Design**: Mobile-friendly interface with React- [Features](#features) - What the app can do

- Filter by status: Watching, Completed, Plan to Watch, On Hold, Dropped

- **Works in mock mode** with browser localStorage- [Technology Stack](#technology-stack) - Tech used



### 🤖 AI Recommendations---- [Installation](#installation--setup) - How to install

- Personalized "For You" page

- Recommendations based on your watchlist- [Authentication & Login](#authentication--login) - How to login

- Multi-factor scoring algorithm

- Genre preferences analysis## 🛠️ Tech Stack- [Running the App](#running-the-application) - Start the app



### 📊 Statistics- [API Endpoints](#api-endpoints) - Backend API

- Watch statistics and analytics

- Genre preference tracking**Frontend**: React 19, React Router 6, Axios  - [Troubleshooting](#troubleshooting) - Fix common issues

- Average ratings and totals

**Backend**: Express.js, Node.js, Mongoose (optional), JWT  - [Database Setup](#mongodb-database-setup) - MongoDB configuration

---

**Database**: MongoDB (optional - works without it)  

## 🚀 Quick Start (5 Minutes)

**APIs**: Jikan API v4 (free anime database)---

### Prerequisites

- Node.js 14+ and npm

- Git

---## 🚀 Quick Start

### 1. Clone & Install

```bash

cd anime_app

npm install## 🚀 Quick Start (5 minutes)### In 5 Minutes



# Install server dependencies

cd server

npm install### Installation```bash

cd ..

# 1. Install dependencies

# Install client dependencies

cd client```bashcd server && npm install

npm install

cd ..cd server && npm installcd ../client && npm install

```

cd ../client && npm install

### 2. Start Backend

```bash```# 2. Start backend (Terminal 1)

cd server

npm startcd ../server

# Server runs on http://localhost:5001

# Automatically starts in MOCK MODE (no database needed)### Runningnpm start

```

# Backend: http://localhost:5001

### 3. Start Frontend (in new terminal)

```bash**Terminal 1 - Backend:**

cd client

npm start```bash# 3. Start frontend (Terminal 2)

# App opens at http://localhost:3000

```cd server && npm startcd ../client



### 4. Test the App# Runs on http://localhost:5001npm start

1. **Login**: Click "Login" → Enter any credentials (demo uses mock mode)

   - Email: `test@test.com````# Frontend: http://localhost:3000

   - Password: `password`

   

2. **Explore**: Click "Explore" → Browse anime from Jikan API

   **Terminal 2 - Frontend:**# 4. Login with ANY credentials in mock mode

3. **Add to Watchlist**: Click "Add to Watchlist" button

   - Anime stored in browser localStorage```bash# Example: user@example.com / password123

   

4. **View Watchlist**: Click "My Watchlist" → See your added animecd client && npm start```

   

5. **Recommendations**: Click "For You" → Get AI recommendations based on your list# Opens http://localhost:3000



---```**That's it! Your app is running.** ✅



## 🏗️ Project Structure



```### Login---

anime_app/

├── server/                 # Express backend

│   ├── middleware/        # Auth, mock data

│   ├── routes/            # API endpoints- **Email**: any@email.com## ✨ Features

│   │   ├── auth.js       # Login/Register

│   │   ├── watchlist.js  # Watchlist CRUD- **Password**: anything

│   │   └── recommendations.js  # AI recommendations

│   ├── models/           # MongoDB schemas (optional)- (Mock mode accepts any credentials)### User Features

│   └── index.js          # Server entry point

│- ✅ User Authentication (Register/Login/Logout)

├── client/                # React frontend

│   ├── src/---- ✅ Personal Watchlist - Add/remove anime

│   │   ├── pages/        # Route components

│   │   │   ├── Landing/  # Home page- ✅ Episode Tracking - Track progress

│   │   │   ├── Explore/  # Browse anime

│   │   │   ├── Watchlist/  # Your list## 📚 API Endpoints- ✅ User Profile - View and edit profile

│   │   │   └── ForYou/   # Recommendations

│   │   ├── services/     # API & external services- ✅ Search & Filter - Find anime by genre/type

│   │   ├── context/      # Auth state management

│   │   └── App.js        # Main component### Authentication- ✅ Watch Status - Mark anime as watching/completed/dropped

│   └── package.json

│- `POST /api/auth/register` - Register new user

└── README.md             # This file

```- `POST /api/auth/login` - Login### Community Features



---- `GET /api/auth/user` - Get current user- ✅ Clubs - Join anime communities



## 🔌 API Endpoints- ✅ Reviews & Ratings - Write and read reviews



### Authentication### Watchlist- ✅ Member Profiles - View other users

| Method | Endpoint | Description |

|--------|----------|-------------|- `GET /api/watchlist` - Get user's watchlist

| POST | `/api/auth/login` | Login user |

| POST | `/api/auth/register` | Register new user |- `POST /api/watchlist` - Add anime### Content Features



**Example:**- `PUT /api/watchlist/:id` - Update- ✅ Landing Page - Beautiful hero section

```bash

curl -X POST http://localhost:5001/api/auth/login \- `DELETE /api/watchlist/:id` - Remove- ✅ Explore Page - Browse all anime

  -H "Content-Type: application/json" \

  -d '{"email":"test@test.com","password":"password"}'- ✅ Series Detail - Full anime information

```

### Recommendations- ✅ Real Images - Actual anime posters from Jikan API

### Watchlist

| Method | Endpoint | Description |- `GET /api/recommendations` - Get personalized recommendations- ✅ Home Dashboard - Trending anime recommendations

|--------|----------|-------------|

| GET | `/api/watchlist` | Get user's watchlist |- `GET /api/recommendations/trending` - Get trending anime

| POST | `/api/watchlist` | Add to watchlist |

| PUT | `/api/watchlist/:id` | Update watchlist item |- `GET /api/recommendations/similar/:id` - Similar anime### Technical Features

| DELETE | `/api/watchlist/:id` | Remove from watchlist |

| GET | `/api/watchlist/stats` | Get watchlist stats |- ✅ Real-time Updates - Socket.IO ready



**Add to Watchlist (POST):**### Series- ✅ Responsive Design - Mobile/tablet/desktop

```bash

curl -X POST http://localhost:5001/api/watchlist \- `GET /api/series` - Get all anime- ✅ Dark/Light Mode - Theme switching

  -H "Content-Type: application/json" \

  -H "Authorization: Bearer YOUR_TOKEN" \- `GET /api/series/:id` - Get details- ✅ API Caching - Efficient data fetching

  -d '{

    "seriesId": "5114",- `GET /api/series/search/:query` - Search- ✅ Error Handling - Graceful messages

    "status": "plan-to-watch",

    "title": "Fullmetal Alchemist",

    "image": "https://...",

    "genres": ["Action", "Drama"]------

  }'

```



### Recommendations## 🗄️ Database (Optional)## 🛠️ Technology Stack

| Method | Endpoint | Description |

|--------|----------|-------------|

| GET | `/api/recommendations` | Get recommendations for logged-in user |

The app works perfectly in **MOCK MODE without any database**. ### Frontend

---

- React 19.2.0

## 🗄️ Database Setup (Optional)

To use a real MongoDB:- React Router 6.20.0

The app works **without a database** (mock mode). To use MongoDB:

- Axios

### Option 1: MongoDB Atlas (Cloud - Recommended)

1. Go to https://www.mongodb.com/cloud/atlas### Option 1: MongoDB Atlas (Cloud - Recommended)- Socket.IO Client

2. Create free account and cluster

3. Get connection string: `mongodb+srv://user:password@cluster.mongodb.net/anime_tracker`1. Create account at https://www.mongodb.com/cloud/atlas- CSS3 with variables

4. Update `server/.env`:

   ```2. Get connection string

   MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/anime_tracker

   ```3. Add to `server/.env`:### Backend



### Option 2: Docker (Local)   ```env- Node.js

```bash

docker run -d -p 27017:27017 --name anime_mongo mongo:latest   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/anime_tracker- Express.js

```

   ```- MongoDB + Mongoose

Update `server/.env`:

```- JWT Authentication

MONGODB_URI=mongodb://localhost:27017/anime_tracker

```### Option 2: Docker- Socket.IO



### Option 3: Windows Install```bash

1. Download from https://www.mongodb.com/try/download/community

2. Install with default settingsdocker run -d -p 27017:27017 --name anime_mongo mongo:latest### External APIs

3. MongoDB runs at `mongodb://localhost:27017`

# Update .env: MONGODB_URI=mongodb://localhost:27017/anime_tracker- Jikan API v4 - Anime database with images

Update `server/.env`:

``````

MONGODB_URI=mongodb://localhost:27017/anime_tracker

```---



---### Option 3: Windows



## 🔧 Environment Variables1. Download from https://www.mongodb.com/try/download/community## 📁 Project Structure



Create `server/.env`:2. Install and run MongoDB

```properties

# Database (leave empty for mock mode)3. Update `.env`: `MONGODB_URI=mongodb://localhost:27017/anime_tracker````

MONGODB_URI=

anime_app/

# Server

PORT=5001---├── client/

NODE_ENV=development

│   ├── src/

# JWT

JWT_SECRET=your_super_secret_jwt_key_change_this_in_production## 🔐 Environment Variables│   │   ├── pages/

JWT_EXPIRE=7d

│   │   │   ├── Landing/ - Hero page

# Frontend

CLIENT_URL=http://localhost:3000Create `server/.env`:│   │   │   ├── Dashboard/ - Home dashboard

```

│   │   │   ├── Explore/ - Search & browse

---

```env│   │   │   ├── AnimeDetail/ - Series details

## 🎯 How It Works

MONGODB_URI=│   │   │   ├── Watchlist/ - User watchlist

### 1. Mock Mode Flow

```PORT=5001│   │   │   ├── Community/ - Clubs

User Login (any credentials)

    ↓NODE_ENV=development│   │   │   ├── Profile/ - User profile

Token created with "mock_" prefix

    ↓JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_123456789│   │   │   └── Auth/ - Login/Register

Add anime from Jikan API (real images, real data)

    ↓JWT_EXPIRE=7d│   │   ├── components/ - Reusable components

Saved to browser localStorage (not database)

    ↓CLIENT_URL=http://localhost:3000│   │   ├── services/

View in Watchlist → Reads from localStorage

    ↓```│   │   │   ├── api.js - Backend calls

AI recommendations based on localStorage items

```│   │   │   └── animeApi.js - Jikan API



### 2. Watchlist with Jikan API---│   │   ├── context/ - React Context

- Search/browse uses **Jikan API v4** (free, no auth required)

- Real anime images and metadata│   │   └── App.js - Router

- Your list stored in localStorage (mock) or MongoDB (production)

## 📁 Project Structure│   └── package.json

### 3. AI Recommendations Algorithm

- **Genre Matching (40%)**: Recommends anime with similar genres│

- **Rating Quality (30%)**: Prefers highly-rated anime (7.0+)

- **Recency Bonus (20%)**: Newer anime get priority```├── server/

- **Type Matching (10%)**: Considers anime type (TV, Movie, etc)

anime_app/│   ├── models/ - Database schemas

---

├── client/              # React frontend│   │   ├── User.js

## 🧪 Testing the Watchlist

│   ├── src/│   │   ├── Series.js

### Test Scenario:

1. Login with any email/password (mock mode accepts all)│   │   ├── components/│   │   ├── Watchlist.js

2. Go to Explore → Search for "Demon Slayer"

3. Click "Add to Watchlist"│   │   ├── pages/│   │   ├── Club.js

4. Go to My Watchlist → Should see anime with image

5. Click "+1 Episode" to track progress│   │   └── index.js│   │   ├── Review.js

6. Go to "For You" → See recommendations

│   └── package.json│   │   └── Anime.js

### If watchlist is empty:

- ✅ Check browser's Developer Tools → Application → Storage → localStorage├── server/              # Express backend│   ├── routes/ - API endpoints

- ✅ Look for `anime_watchlist` key with saved items

- ✅ Refresh page (items should still appear from localStorage)│   ├── middleware/│   │   ├── auth.js

- ✅ If using Database: Check MongoDB for watchlist entries

│   ├── models/│   │   ├── series.js

---

│   ├── routes/│   │   ├── watchlist.js

## 🐛 Troubleshooting

│   ├── .env│   │   ├── clubs.js

### Backend won't start

```bash│   ├── index.js│   │   └── reviews.js

# Kill existing Node processes

taskkill /IM node.exe /F│   └── package.json│   ├── middleware/



# Clear npm cache└── README.md│   │   ├── auth.js - JWT verification

npm cache clean --force

```│   │   └── mockData.js - Mock data

# Reinstall

npm install│   ├── utils/ - Utilities



# Start again---│   ├── index.js - Server entry

npm start

```│   ├── .env - Configuration



### Watchlist shows empty## 🎯 Workflow│   └── package.json

- ✅ Make sure you're logged in

- ✅ Check localStorage in DevTools (F12 → Storage → localStorage)│

- ✅ Try adding an anime again from Explore page

- ✅ Clear browser cache if using old version1. **User registers/logs in** → Gets JWT token└── README.md - This file



### API returns 401 Unauthorized2. **Explores anime** → Browses Jikan API catalog```

- ✅ Make sure you have JWT token from login

- ✅ Token should be in Authorization header: `Bearer YOUR_TOKEN`3. **Adds to watchlist** → Frontend POSTs to `/api/watchlist`

- ✅ Try logging in again to get fresh token

4. **Views recommendations** → Backend analyzes watchlist, returns suggestions---

### Jikan API errors

- ✅ API might be temporarily down5. **Manages watchlist** → Update status or remove anime

- ✅ Check https://jikan.moe/  status

- ✅ Try different search terms## 💻 Installation & Setup

- ✅ Reload page and try again

---

---

### Prerequisites

## 📱 Frontend Components

## 🐛 Troubleshooting- Node.js 14+

### Pages

- **Landing** (`/`) - Welcome page with Jikan API integration- npm or yarn

- **Explore** (`/explore`) - Browse and search anime

- **Watchlist** (`/my-watchlist`) - Your anime list| Problem | Solution |- Optional: MongoDB (Docker or local)

- **For You** (`/for-you`) - AI recommendations

- **Login** (`/login`) - User authentication|---------|----------|- Optional: MongoDB Atlas account



### Key Features| Backend won't start | Check if port 5001 is free: `netstat -ano \| findstr :5001` |

- Protected routes (require login)

- JWT token stored in localStorage| MongoDB errors | App runs in MOCK MODE automatically - no database needed! |### Step 1: Install Backend

- Auto-includes token in API requests

- Responsive design for mobile/tablet| CORS errors | Make sure `CLIENT_URL=http://localhost:3000` in `.env` |



---| Can't login | Clear localStorage: `localStorage.clear()` in browser console |```bash



## 🔐 Security Notes| API 500 errors | Check backend console for error messages |cd server



- **Default JWT Secret**: Change `JWT_SECRET` in `.env` for productionnpm install

- **Mock Mode**: Uses "mock_" prefix for test tokens

- **CORS**: Configured for localhost, update for production---```

- **Token Expiry**: Set to 7 days (configurable in `.env`)



---

## 🔄 How It Works### Step 2: Install Frontend

## 📊 Tech Stack



### Frontend

- **React 19.2.0** - UI framework### Authentication```bash

- **React Router 6** - Page routing

- **Axios** - HTTP client with JWT interceptor- User logs in with email/passwordcd ../client

- **CSS** - Styling with responsive design

- Backend generates JWT token (mock tokens prefixed with `mock_`)npm install

### Backend

- **Express.js** - Web framework- Frontend stores token in localStorage```

- **Node.js** - Runtime

- **Mongoose** - MongoDB ODM (optional)- Axios interceptor adds token to all API requests

- **JWT** - Authentication

- **Socket.IO** - Real-time features (scaffolding)- Auth middleware verifies token on protected routes### Step 3: Configure Backend (Optional)



### External APIs

- **Jikan API v4** - Anime data (free, no auth)

### Watchlist System```bash

### Database (Optional)

- **MongoDB** - Data persistence- User adds anime from Explore pagecd ../server

- Works without DB in mock mode

- POST `/api/watchlist` with anime datacp .env.example .env

---

- Backend stores in watchlist (or mock localStorage)# Edit .env if needed

## 📝 Notes

- User can update status or remove anime```

- App is **fully functional in mock mode** (no database required)

- Anime data comes from **Jikan API** (official MyAnimeList scraper)

- Watchlist in mock mode uses **browser localStorage**

- Recommendations use **multi-factor scoring algorithm**### Recommendations### Step 4: Two Modes Available

- All endpoints have proper **error handling**

The AI engine scores anime based on:

---

- **Genre Matching** (40%) - Recommends genres you watch#### Mode A: Mock Mode (Default - No Database)

## 🎓 Learning Resources

- **Quality** (30%) - Prefers rated 7.0+```bash

- [Jikan API Docs](https://jikan.moe/)

- [React Hooks Guide](https://react.dev/reference/react)- **Recency** (20%) - Newer anime get higher scorenpm start

- [Express.js Guide](https://expressjs.com/)

- [MongoDB Tutorial](https://www.mongodb.com/docs/manual/)- **Type** (10%) - Matches animation style```

- [JWT Authentication](https://jwt.io/)

- Works immediately

---

### Mock Mode- No setup required

## 📄 License

- Operates without MongoDB- Any login credentials work

This project is open source. Feel free to fork and modify!

- JWT tokens prefixed with "mock_"- Perfect for testing

---

- Auth middleware detects mock tokens

## ❓ FAQ

- Perfect for development and testing#### Mode B: Real Database Mode (MongoDB)

**Q: Do I need MongoDB to run this?**

A: No! The app works perfectly in mock mode with browser localStorage. MongoDB is optional for persistent storage.See "MongoDB Database Setup" section below, then:



**Q: How is the Jikan API integrated?**---```bash

A: The frontend calls Jikan API v4 directly to search and get trending anime. No backend proxy needed.

npm start

**Q: Can I use my own database?**

A: Yes! Connect any MongoDB instance via `MONGODB_URI` in `.env`.## 🌟 Features in Detail```



**Q: How long are recommendations computed?**

A: Instantly! The algorithm is lightweight and scores anime based on genre, rating, recency, and type.

### Landing Page---

**Q: Will my watchlist persist after browser refresh?**

A: Yes! In mock mode, it's saved to localStorage. In production mode with DB, it's saved to MongoDB.- Hero section with featured anime



---- Latest releases## 🔐 Authentication & Login



**Questions?** Check the GitHub issues or create a new one!- Quick navigation



Happy tracking! 🎬✨### How It Works


### Explore Page

- Browse all anime with pagination#### In Mock Mode (Default)

- Search by title- No database required

- View details (rating, synopsis, genres, episodes)- Accept ANY email/password

- "Add to Watchlist" button- Perfect for quick testing

- Real anime images from Jikan API- Sessions stored in browser



### Watchlist Page#### In Database Mode

- Organize by status (watching, completed, plan-to-watch, dropped)- Real user accounts

- Update status with dropdown- Passwords hashed and stored

- Remove anime with delete button- JWT tokens issued

- Statistics (total watched, average rating)- Data persists



### For You Page### Test Login

- AI-generated personalized recommendations

- Reason for each recommendation**Mock Mode (use any credentials):**

- User profile summary```

- Refresh recommendations buttonEmail: user@example.com

Password: password123

---```



## 🤝 Contributing**Or:**

```

Fork and submit pull requests!Email: test@anime.com

Password: test123

---```



## 📝 Development Notes### Login Steps



### Adding New Anime Sources1. Open http://localhost:3000

The app uses **Jikan API** (free, no auth needed):2. Click "Login"

```javascript3. Enter email and password

fetch('https://api.jikan.moe/rest/v4/anime')4. Click "Login"

  .then(res => res.json())5. You're logged in! ✓

  .then(data => console.log(data.data));

```### Features After Login

- ✅ Access dashboard

### Extending Recommendations- ✅ Add to watchlist

- Replace `getMockRecommendations()` in `server/routes/recommendations.js`- ✅ Write reviews

- Add ML model training- ✅ Join clubs

- Store user preferences in database- ✅ View profile

- ✅ See recommendations

### Adding Social Features

- Create `server/routes/clubs.js`---

- Add Socket.IO handlers for real-time chat

- Create Club and Review models## 📦 MongoDB Database Setup

- Add frontend pages

### Option A: Docker (2 Minutes - Fastest)

---

```powershell

## 📧 Supportdocker run -d -p 27017:27017 --name anime_mongo \

  -e MONGO_INITDB_ROOT_USERNAME=animeapp_user \

For issues:  -e MONGO_INITDB_ROOT_PASSWORD=AniMeApp@2025 \

1. Check Troubleshooting section  mongo:latest

2. Review API documentation above```

3. Check browser console for errors

4. Ensure both servers running on correct portsAdd to `server/.env`:

```

---MONGODB_URI=mongodb://animeapp_user:AniMeApp@2025@localhost:27017/anime_tracker?authSource=admin

```

**Happy anime tracking!** 🎌

### Option B: MongoDB Atlas (5 Minutes - Best)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create free cluster
4. Create user: `animeapp_user` / `AniMeApp@2025`
5. Get connection string
6. Add to `server/.env`

Connection string format:
```
mongodb+srv://animeapp_user:PASSWORD@cluster0.xxxxx.mongodb.net/anime_tracker?retryWrites=true&w=majority
```

### Option C: Windows Local (10 Minutes)

1. Download: https://www.mongodb.com/try/download/community
2. Run MSI installer
3. Select "Install MongoDB as Windows Service"
4. Add to `server/.env`:
```
MONGODB_URI=mongodb://localhost:27017/anime_tracker
```

### Populate Sample Data

```bash
cd server
node seed.js
```

Creates:
- 6 anime series
- 2 sample users
- 1 anime club
- 1 sample review

---

## 🎬 Running the Application

### Terminal 1: Backend

```bash
cd server
npm start
```

Expected output:
```
🔗 Attempting to connect to MongoDB...
✅ MongoDB connected successfully! (or MOCK MODE)
🚀 Server running on port 5001
```

### Terminal 2: Frontend

```bash
cd client
npm start
```

Expected output:
```
Compiled successfully!
You can now view anime-tracker in the browser.
Local: http://localhost:3000
```

### Open in Browser

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5001/api

---

## 🔌 API Endpoints

### Authentication
```
POST /api/auth/register        - Create account
POST /api/auth/login           - Login
GET  /api/auth/profile         - Get user (protected)
```

### Series
```
GET  /api/series               - Get all
POST /api/series               - Add new (protected)
GET  /api/series/:id           - Get by ID
PUT  /api/series/:id           - Update (protected)
DELETE /api/series/:id         - Delete (protected)
```

### Watchlist
```
GET  /api/watchlist            - Get watchlist (protected)
POST /api/watchlist            - Add item (protected)
PUT  /api/watchlist/:id        - Update status (protected)
DELETE /api/watchlist/:id      - Remove (protected)
```

### Clubs
```
GET  /api/clubs                - Get all
POST /api/clubs                - Create (protected)
GET  /api/clubs/:id            - Get by ID
PUT  /api/clubs/:id            - Update (protected)
DELETE /api/clubs/:id          - Delete (protected)
```

### Reviews
```
GET  /api/reviews              - Get all
POST /api/reviews              - Create (protected)
PUT  /api/reviews/:id          - Update (protected)
DELETE /api/reviews/:id        - Delete (protected)
```

### Health
```
GET  /api/health               - Server health check
```

---

## 🐛 Troubleshooting

### Can't Login

**Issue:** Login fails with any credentials

**Solution:**
1. Check backend is running: `http://localhost:5001/api/health`
2. Check console (F12) for errors
3. In mock mode: ANY credentials should work
4. Try different credentials
5. Restart backend

### No Images Showing

**Issue:** Anime posters don't appear

**Causes:**
- Jikan API rate-limited (wait 5 min)
- No internet connection
- Browser blocking images

**Solution:**
1. Refresh page
2. Check browser console
3. Allow third-party images
4. App has image fallbacks

### Port Already in Use

**Issue:** "Port 3000" or "Port 5001" already in use

**Solution:**
```powershell
# Find process
netstat -ano | findstr :3000
netstat -ano | findstr :5001

# Kill process (replace PID)
Stop-Process -Id <PID> -Force

# Start again
npm start
```

### MongoDB Connection Error

**Issue:** "Cannot connect to MongoDB"

**Solution:**
1. Check MongoDB is running
   - Docker: `docker ps`
   - Windows: `Get-Service MongoDB`
2. Check `.env` connection string
3. Verify credentials
4. Check IP whitelist (Atlas)
5. App works in mock mode if DB fails

### Session Lost After Refresh

**Issue:** Logged in, refresh, then logged out

**Solution:**
1. Enable localStorage in browser
2. Check token not expired (7 days)
3. Login again
4. Clear cookies if needed

### API Errors

**Issue:** "Cannot reach backend"

**Solution:**
1. Check backend running: `npm start`
2. Check backend URL correct
3. Check CORS enabled
4. Check browser console error
5. Restart everything

---

## 🚀 Deployment

### Deploy Backend

**Railway (Recommended):**
1. Visit railway.app
2. Connect GitHub
3. Set environment variables
4. Deploy

**Render:**
1. Visit render.com
2. Connect GitHub
3. Add .env variables
4. Deploy

**Heroku:**
```bash
heroku create anime-tracker-api
git push heroku main
```

### Deploy Frontend

**Vercel (Recommended):**
1. Visit vercel.com
2. Connect GitHub
3. Auto-deploys on push

**Netlify:**
1. Visit netlify.com
2. Connect GitHub
3. Configure build
4. Deploy

**GitHub Pages:**
```bash
npm run build
# Push build folder
```

### Production Checklist

- ✅ Change JWT_SECRET
- ✅ Use MongoDB Atlas
- ✅ Enable HTTPS
- ✅ Setup SSL
- ✅ Configure CORS
- ✅ Enable logging
- ✅ Setup monitoring
- ✅ Enable backups
- ✅ Rate limiting

---

## 📞 Support

### Quick Fixes

```bash
# Clear and reinstall
rm -r node_modules package-lock.json
npm install

# Clear npm cache
npm cache clean --force

# Restart backend
cd server
npm start

# Restart frontend (new terminal)
cd client
npm start

# Clear browser cache
# F12 → Application → Clear all
```

### Check These First

1. **Console Errors** - F12 → Console
2. **Backend Running** - http://localhost:5001/api/health
3. **Network Tab** - F12 → Network → Check requests
4. **Backend Logs** - Look at server terminal
5. **Error Messages** - Read them carefully!

---

## ✅ What You Get

✅ Full-featured anime tracking app  
✅ User authentication  
✅ Watchlist management  
✅ Community features  
✅ Real anime data  
✅ Responsive design  
✅ Mock mode for quick testing  
✅ Production-ready code  
✅ Easy deployment  
✅ Comprehensive documentation  

---

## 🎉 You're Ready!

1. ✅ Run `npm start` in backend and frontend
2. ✅ Login with any credentials
3. ✅ Explore the app
4. ✅ Setup MongoDB (optional)
5. ✅ Build more features

**Start coding! 🚀**

---

*Last updated: November 5, 2025*  
*Status: ✅ Production Ready*
- **Node.js** - Runtime environment
- **Express.js** - Web application framework
- **MongoDB** - Database (with Mongoose ODM)
- **Socket.IO** - Real-time bidirectional communication
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Development
- **nodemon** - Auto-restart server during development
- **dotenv** - Environment variable management

## 📁 Project Structure

```
anime_app/
├── client/                 # React frontend
│   ├── public/            # Static files
│   └── src/
│       ├── components/    # Reusable components
│       ├── pages/         # Page components
│       ├── context/       # React context providers
│       ├── services/      # API services
│       ├── App.js         # Main app component
│       └── index.js       # Entry point
│
├── server/                # Express backend
│   ├── models/           # Mongoose models
│   ├── routes/           # API routes
│   ├── middleware/       # Custom middleware
│   ├── utils/            # Utility functions & mock data
│   └── index.js          # Server entry point
│
├── .env                  # Environment variables
├── package.json          # Root dependencies
└── PROJECT_OVERVIEW.md   # Detailed project documentation

```

## 🚀 Getting Started

### Prerequisites

- **Node.js** >= 14.0.0
- **npm** or **yarn**
- **MongoDB** (optional - app works in mock mode without it)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd anime_app
   ```

2. **Install dependencies**
   ```bash
   # Install root dependencies
   npm install
   
   # Install client dependencies
   cd client
   npm install
   cd ..
   ```

3. **Configure environment variables**
   ```bash
   # Copy the example .env or create one
   # See Environment Variables section below
   ```

4. **Start the application**

   **Option 1: With MongoDB (Full functionality)**
   ```bash
   # Make sure MongoDB is running
   # mongod
   
   # Start backend (from root directory)
   node server/index.js
   
   # In another terminal, start frontend
   cd client
   npm start
   ```

   **Option 2: Without MongoDB (Mock Data Mode)**
   ```bash
   # The app automatically runs in mock mode if MongoDB is not available
   
   # Start backend (from root directory)
   node server/index.js
   
   # In another terminal, start frontend
   cd client
   npm start
   ```

5. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5001/api

## 🔐 Environment Variables

Create a `.env` file in the root directory:

```env
# Server Configuration
PORT=5001
NODE_ENV=development

# Database (Optional - works without MongoDB)
MONGODB_URI=mongodb://localhost:27017/anime_tracker
# Or use MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/anime_tracker

# JWT Secret (change in production)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Client URL (for CORS)
CLIENT_URL=http://localhost:3000
```

## 📜 Available Scripts

### Root Directory

```bash
npm install          # Install dependencies
node server/index.js # Start backend server
```

### Client Directory

```bash
npm start    # Start development server (port 3000)
npm build    # Build for production
npm test     # Run tests
npm eject    # Eject from Create React App (one-way operation)
```

## 📚 API Documentation

### Base URL
```
http://localhost:5001/api
```

### Endpoints

#### Health Check
- `GET /api/health` - Check API status

#### Series
- `GET /api/series` - Get all series (with filters)
  - Query params: `type`, `genre`, `status`, `search`, `limit`, `page`
- `GET /api/series/:id` - Get series by ID
- `POST /api/series` - Create new series (Auth required)
- `PUT /api/series/:id` - Update series (Auth required)
- `DELETE /api/series/:id` - Delete series (Auth required)
- `GET /api/series/genres/all` - Get all available genres

#### Watchlist
- `GET /api/watchlist` - Get user's watchlist (Auth required)
- `POST /api/watchlist` - Add series to watchlist (Auth required)
- `PUT /api/watchlist/:id` - Update watchlist item (Auth required)
- `DELETE /api/watchlist/:id` - Remove from watchlist (Auth required)
- `PUT /api/watchlist/:id/progress` - Update episode progress (Auth required)

#### Recommendations
- `GET /api/recommendations` - Get personalized recommendations (Auth required)
- `GET /api/recommendations/trending` - Get trending series
- `GET /api/recommendations/similar/:seriesId` - Get similar series

#### Clubs
- `GET /api/clubs` - Get all clubs
- `POST /api/clubs` - Create club (Auth required)
- `POST /api/clubs/:id/join` - Join club (Auth required)
- `POST /api/clubs/:id/leave` - Leave club (Auth required)
- `POST /api/clubs/:id/discussions` - Create discussion (Auth required)

#### Reviews
- `GET /api/reviews/series/:seriesId` - Get reviews for series
- `POST /api/reviews` - Create review (Auth required)
- `PUT /api/reviews/:id` - Update review (Auth required)
- `DELETE /api/reviews/:id` - Delete review (Auth required)
- `PUT /api/reviews/:id/vote` - Vote on review (Auth required)

#### Analytics
- `GET /api/analytics/stats` - Get user's viewing statistics (Auth required)
- `GET /api/analytics/genres` - Get genre distribution (Auth required)

#### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Auth required)

## 🎭 Mock Data Mode

The application includes a mock data system that allows you to run and test the app without a MongoDB connection. This is perfect for:

- Development without setting up MongoDB
- Testing and demonstration
- Learning and experimentation

### How it Works

1. When MongoDB is not available, the server automatically switches to Mock Mode
2. Sample data (series, clubs, reviews) is loaded from `server/utils/mockData.js`
3. All API endpoints work with this mock data
4. You'll see `mockMode: true` in API responses

### Mock Data Includes

- 6 sample series (Attack on Titan, Demon Slayer, Stranger Things, etc.)
- 2 sample clubs
- 2 sample reviews
- All genres and categories for filtering

### Limitations in Mock Mode

- Data is not persisted (resets on server restart)
- Authentication is limited
- No real user accounts
- No database queries or complex operations

## 🎨 Features Overview

### Dark/Light Mode
Toggle between themes using the theme switcher in the navigation bar. Preferences are saved to localStorage.

### Watchlist Statuses
- **Watching** - Currently following
- **Completed** - Finished watching
- **Plan to Watch** - Queued for later
- **On Hold** - Temporarily paused
- **Dropped** - Discontinued

### Progress Tracking
- Mark individual episodes as watched
- Visual progress bars
- Automatic completion calculation
- Episode reminders (when MongoDB is connected)

### AI Recommendations
- Based on viewing history
- Genre preference analysis
- Collaborative filtering
- Content-based suggestions

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is for educational and demonstration purposes.

## 🐛 Troubleshooting

### Server won't start
- Check if port 5001 is available
- Ensure all dependencies are installed (`npm install`)
- Check `.env` file configuration

### Frontend can't connect to backend
- Verify backend is running on port 5001
- Check `proxy` setting in `client/package.json`
- Ensure CORS is properly configured

### MongoDB connection issues
- Don't worry! The app works in mock mode
- To use real database, ensure MongoDB is running
- Or use MongoDB Atlas cloud database

## 📞 Support

For issues and questions:
- Check the PROJECT_OVERVIEW.md for detailed information
- Review API documentation above
- Check console logs for errors

## 🎯 Roadmap

- [ ] User authentication with full JWT implementation
- [ ] Real-time notifications for new episodes
- [ ] Advanced analytics dashboard
- [ ] Mobile app (React Native)
- [ ] Integration with streaming platforms
- [ ] Advanced AI recommendation engine
- [ ] User profiles and social features
- [ ] Multi-language support

---

**Built with ❤️ for anime and TV series fans everywhere!**
