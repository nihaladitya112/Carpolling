# 🚀 CommUni - Complete Setup Guide

## Project Overview

**CommUni** is a hyper-local student carpooling platform built with the MERN stack, prioritizing safety and cost-efficiency for college students.

---

## 📁 Project Structure

```
the-cooks/
├── communi-frontend/           # React Frontend
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── .env
├── communi-backend/            # Node.js Backend
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── socket/
│   ├── utils/
│   ├── server.js
│   ├── package.json
│   └── .env
└── COMMUNI_SETUP.md           # This file
```

---

## 🛠️ Prerequisites

Before you begin, ensure you have:

- ✅ **Node.js** (v14+) - [Download](https://nodejs.org/)
- ✅ **MongoDB** - [Download](https://www.mongodb.com/try/download/community) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- ✅ **npm** or **yarn**
- ✅ **Git** (optional)

---

## 🚀 Quick Start (Both Frontend & Backend)

### 1. Backend Setup

```bash
# Navigate to backend folder
cd communi-backend

# Install dependencies
npm install

# Create .env file
copy .env.example .env
# OR on Mac/Linux: cp .env.example .env

# Edit .env file with your configuration
# Minimum required:
PORT=5000
MONGODB_URI=mongodb://localhost:27017/communi
JWT_SECRET=your_random_secret_key_here_123456
FRONTEND_URL=http://localhost:3000

# Start MongoDB (if running locally)
# Windows: net start MongoDB
# Mac: brew services start mongodb-community

# Start backend server
npm run dev
```

**Backend will run on:** `http://localhost:5000`

### 2. Frontend Setup

```bash
# Open NEW terminal
# Navigate to frontend folder
cd communi-frontend

# Install dependencies
npm install

# Create .env file
copy .env.example .env
# OR on Mac/Linux: cp .env.example .env

# Edit .env file
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000

# Start frontend
npm start
```

**Frontend will open on:** `http://localhost:3000`

---

## ✅ Verification Steps

### Test Backend
```bash
# In browser or Postman, visit:
http://localhost:5000/api/health

# Should return:
{
  "status": "success",
  "message": "CommUni Backend API is running"
}
```

### Test Frontend
1. Visit `http://localhost:3000`
2. You should see the CommUni landing page
3. Click "Get Started Free" to register
4. Fill in the form and create an account
5. Login with your credentials
6. Explore the dashboard!

---

## 📋 Complete Setup Checklist

### Backend Checklist
- [ ] Node.js installed
- [ ] MongoDB installed/Atlas configured
- [ ] Backend dependencies installed (`npm install`)
- [ ] `.env` file created and configured
- [ ] MongoDB running
- [ ] Backend server running (`npm run dev`)
- [ ] Health check endpoint working

### Frontend Checklist
- [ ] Frontend dependencies installed (`npm install`)
- [ ] `.env` file created with backend URL
- [ ] Demo mode disabled in `AuthContext.js`
- [ ] Frontend running (`npm start`)
- [ ] Can access landing page
- [ ] Can register and login

---

## 🔧 Configuration Details

### Backend .env Configuration

```env
# Required
PORT=5000
MONGODB_URI=mongodb://localhost:27017/communi
JWT_SECRET=change_this_to_random_string_in_production
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:3000

# Optional (for email verification)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_gmail_app_password
EMAIL_FROM=CommUni <noreply@communi.com>
```

**Note:** Email is optional. The app works without it!

### Frontend .env Configuration

```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000
REACT_APP_GOOGLE_MAPS_API_KEY=your_key_here_optional
```

---

## 🗄️ MongoDB Setup Options

### Option 1: Local MongoDB

```bash
# Install MongoDB Community Edition
# Download from: https://www.mongodb.com/try/download/community

# Start MongoDB
# Windows: net start MongoDB
# Mac: brew services start mongodb-community
# Linux: sudo systemctl start mongod

# Connection String
MONGODB_URI=mongodb://localhost:27017/communi
```

### Option 2: MongoDB Atlas (Cloud - Recommended)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create free account
3. Create cluster (Free M0 tier)
4. Create database user
5. Whitelist IP (0.0.0.0/0 for development)
6. Get connection string
7. Update `.env`:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/communi?retryWrites=true&w=majority
```

---

## 🧪 Testing the Application

### 1. Register a New User

- Go to: `http://localhost:3000/register`
- Fill in details:
  - Name: Test User
  - Email: test@gmail.com (any email works now)
  - Password: password123
  - College: Demo College
  - Phone: 9876543210
  - Gender: Male
- Click "Create Account"
- You'll be redirected to login

### 2. Login

- Email: test@gmail.com
- Password: password123
- Click "Sign In"
- You'll see the dashboard!

### 3. Create a Ride

- Click "Create Ride" in dashboard
- Fill in ride details
- Submit
- Ride will appear in "My Rides"

### 4. Find Rides

- Click "Find Rides"
- Search for rides
- Click on a ride to view details
- Join the ride

### 5. Chat

- Join a ride
- Click "Chat" button
- Send messages in real-time!

### 6. Emergency SOS

- Click "SOS" in navbar
- Add emergency contacts
- Test SOS alert (won't actually send notifications in development)

---

## 🐛 Common Issues & Solutions

### Issue: Backend won't start

**Error:** `MongoError: connect ECONNREFUSED`

**Solution:**
```bash
# Make sure MongoDB is running
# Windows: net start MongoDB
# Mac: brew services start mongodb-community
# Or use MongoDB Atlas cloud URI
```

### Issue: Frontend shows "Registration failed"

**Solution:**
1. Make sure backend is running on port 5000
2. Check `.env` in frontend has correct `REACT_APP_API_URL`
3. Check browser console for errors
4. Verify backend health: `http://localhost:5000/api/health`

### Issue: CORS errors in browser

**Solution:**
1. Check `FRONTEND_URL` in backend `.env` matches your frontend URL
2. Make sure it's `http://localhost:3000` (not `127.0.0.1`)
3. Restart backend after changing `.env`

### Issue: Socket.io not connecting

**Solution:**
1. Check `REACT_APP_SOCKET_URL` in frontend `.env`
2. Make sure backend server is running
3. Check browser console for connection errors
4. Verify JWT token is being sent

### Issue: Demo mode still active

**Solution:**
1. Open `communi-frontend/src/contexts/AuthContext.js`
2. Change line 5: `const DEMO_MODE = false;`
3. Restart frontend

---

## 📱 Features to Test

1. ✅ **Authentication** - Register, Login, Logout
2. ✅ **Create Ride** - Post new rides
3. ✅ **Search Rides** - Find rides with filters
4. ✅ **Join/Leave Rides** - Participate in rides
5. ✅ **Real-time Chat** - Message other riders
6. ✅ **Emergency SOS** - Add contacts, trigger alerts
7. ✅ **User Profile** - View and edit profile
8. ✅ **My Rides** - View ride history
9. ✅ **Dashboard** - See statistics

---

## 🚀 Production Deployment

### Backend Deployment (Heroku/Railway/Render)

```bash
# Set environment variables in platform
PORT=5000
MONGODB_URI=your_atlas_uri
JWT_SECRET=random_string
FRONTEND_URL=https://your-frontend-url.com

# Deploy
git push heroku main
# OR follow platform-specific instructions
```

### Frontend Deployment (Netlify/Vercel)

```bash
# Build command: npm run build
# Publish directory: build
# Environment variables: Add REACT_APP_API_URL
```

---

## 📊 Project Features

### 🔐 Authentication & Security
- JWT-based authentication
- Bcrypt password hashing
- Protected routes
- Email verification (optional)

### 🚗 Ride Management
- Create rides with detailed information
- Search and filter rides
- Join/leave rides
- Real-time updates
- Ride history

### 💬 Real-time Communication
- Socket.io powered chat
- Ride-specific chat rooms
- Typing indicators
- Online status
- Message history

### 🚨 Safety Features
- SOS emergency button
- Emergency contacts management
- Live location sharing capability
- Incident reporting
- User ratings

### 👤 User Features
- Profile management
- Ride statistics
- Money saved tracking
- Eco points system
- User ratings

---

## 🎯 Tech Stack

### Frontend
- React 18
- React Router
- Context API
- Axios
- Socket.io Client
- React Leaflet (Maps)
- Pure CSS (No Tailwind)

### Backend
- Node.js
- Express
- MongoDB & Mongoose
- JWT
- Socket.io
- Bcrypt
- Nodemailer

---

## 📝 API Documentation

See `communi-backend/README.md` for complete API documentation.

### Key Endpoints:

**Auth:**
- POST `/api/auth/register` - Register
- POST `/api/auth/login` - Login
- GET `/api/auth/profile` - Get profile

**Rides:**
- GET `/api/rides` - Get all rides
- POST `/api/rides` - Create ride
- GET `/api/rides/search` - Search rides
- POST `/api/rides/:id/join` - Join ride

**Chat:**
- GET `/api/chat/:rideId/messages` - Get messages
- POST `/api/chat/:rideId/messages` - Send message

**Emergency:**
- POST `/api/emergency/sos` - Trigger SOS
- GET `/api/emergency/contacts` - Get contacts

---

## 🎓 Development Tips

1. **Keep both terminals open** - Frontend and Backend
2. **Check browser console** - For frontend errors
3. **Check terminal logs** - For backend errors
4. **Use MongoDB Compass** - Visual database tool
5. **Use Postman** - Test API endpoints
6. **Clear browser cache** - If styles don't update

---

## 🆘 Need Help?

1. Check backend logs in terminal
2. Check frontend console (F12)
3. Verify .env files are correct
4. Ensure MongoDB is running
5. Check ports 3000 and 5000 are not in use

---

## 🎉 Success!

If you can:
- ✅ Register a new user
- ✅ Login successfully
- ✅ See the dashboard
- ✅ Create a ride
- ✅ Send a chat message

**You're all set! CommUni is running successfully!** 🚀

---

## 📞 Support

Built for hackathon - CommUni Team

Good luck with your demo! 🏆
