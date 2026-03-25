# 🚀 CommUni Backend - Student Carpooling Platform

Complete MERN stack backend for CommUni student carpooling platform.

## 📦 Features

✅ **User Authentication** - JWT-based auth with email verification  
✅ **Ride Management** - Create, search, join, leave rides  
✅ **Real-time Chat** - Socket.io powered messaging  
✅ **Emergency SOS** - Alert system with emergency contacts  
✅ **User Ratings** - Rate drivers and passengers  
✅ **Location Tracking** - Real-time location updates  
✅ **Secure API** - Helmet, CORS, validation  

## 🛠️ Tech Stack

- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Socket.io** - Real-time communication
- **Bcrypt** - Password hashing
- **Nodemailer** - Email service

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd communi-backend
npm install
```

### 2. Setup Environment

```bash
# Copy example env file
cp .env.example .env

# Edit .env and add your configuration
```

**Required Environment Variables:**
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/communi
JWT_SECRET=your_secret_key_here
FRONTEND_URL=http://localhost:3000
```

### 3. Start MongoDB

Make sure MongoDB is running on your system:

```bash
# Windows (if installed as service)
net start MongoDB

# Mac (with Homebrew)
brew services start mongodb-community

# Or use MongoDB Atlas (cloud)
# Update MONGODB_URI in .env with your Atlas connection string
```

### 4. Run the Server

```bash
# Development mode with nodemon
npm run dev

# Production mode
npm start
```

Server will run on `http://localhost:5000`

## 📚 API Endpoints

### Authentication
```
POST   /api/auth/register          - Register new user
POST   /api/auth/login             - Login user
POST   /api/auth/verify-email      - Verify email
GET    /api/auth/profile           - Get user profile
PUT    /api/auth/profile           - Update profile
POST   /api/auth/logout            - Logout user
```

### Rides
```
GET    /api/rides                  - Get all rides
POST   /api/rides                  - Create new ride
GET    /api/rides/search           - Search rides
GET    /api/rides/user/my-rides    - Get user's rides
GET    /api/rides/:id              - Get ride by ID
PUT    /api/rides/:id              - Update ride
DELETE /api/rides/:id              - Delete ride
POST   /api/rides/:id/join         - Join a ride
POST   /api/rides/:id/leave        - Leave a ride
```

### Chat
```
GET    /api/chat/my-chats                 - Get user's chats
GET    /api/chat/:rideId/messages         - Get ride messages
POST   /api/chat/:rideId/messages         - Send message
```

### Emergency
```
POST   /api/emergency/sos                 - Trigger SOS alert
GET    /api/emergency/contacts            - Get emergency contacts
POST   /api/emergency/contacts            - Add emergency contact
DELETE /api/emergency/contacts/:id        - Delete contact
POST   /api/emergency/report              - Report incident
```

### Ratings
```
POST   /api/ratings/user/:userId          - Rate a user
GET    /api/ratings/user/:userId          - Get user ratings
```

## 🔌 Socket.io Events

### Client → Server
```javascript
'join-ride-chat'      - Join ride chat room
'leave-ride-chat'     - Leave ride chat room
'send-message'        - Send chat message
'location-update'     - Share location
'typing'              - Show typing indicator
'stop-typing'         - Hide typing indicator
```

### Server → Client
```javascript
'new-message'         - New chat message
'user-joined'         - User joined chat
'user-left'           - User left chat
'passenger-joined'    - Passenger joined ride
'location-update'     - Location update
'sos-alert'           - Emergency SOS alert
'user-typing'         - User is typing
'user-stop-typing'    - User stopped typing
```

## 📁 Project Structure

```
communi-backend/
├── controllers/          # Request handlers
│   ├── authController.js
│   ├── rideController.js
│   ├── chatController.js
│   └── emergencyController.js
├── models/              # Mongoose models
│   ├── User.js
│   ├── Ride.js
│   ├── Chat.js
│   ├── EmergencyContact.js
│   └── SOSAlert.js
├── routes/              # API routes
│   ├── auth.js
│   ├── rides.js
│   ├── chat.js
│   ├── emergency.js
│   ├── ratings.js
│   └── notifications.js
├── middleware/          # Custom middleware
│   └── auth.js
├── socket/              # Socket.io handlers
│   └── socketHandler.js
├── utils/               # Utility functions
│   ├── email.js
│   └── notifications.js
├── .env.example         # Environment template
├── server.js            # Entry point
└── package.json
```

## 🔐 Authentication

All protected routes require a Bearer token:

```javascript
headers: {
  'Authorization': 'Bearer YOUR_JWT_TOKEN'
}
```

## 🧪 Testing API

### Using curl:

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@college.edu","password":"password123","college":"Test College","phone":"9876543210","gender":"male"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@college.edu","password":"password123"}'
```

### Using Postman:

1. Import the API endpoints
2. Set `Authorization` header with token
3. Test all endpoints

## 📊 Database Models

### User
- name, email, password (hashed)
- college, phone, gender, bio
- rating, totalRides, moneySaved, ecoPoints
- Email verification status

### Ride
- driver, passengers
- from, to, date, time
- vehicleType, vehicleNumber
- availableSeats, costPerPerson
- genderPreference, status

### Chat
- ride reference
- participants
- messages array
- lastMessage, lastMessageAt

### EmergencyContact
- user reference
- name, phone, relationship

### SOSAlert
- user, ride references
- location (lat/lng)
- status, notifiedContacts

## 🔒 Security Features

- **Password Hashing** - Bcrypt with salt
- **JWT Tokens** - Secure authentication
- **Helmet** - Security headers
- **CORS** - Cross-origin protection
- **Input Validation** - Mongoose validation
- **Rate Limiting** - (Ready to implement)

## 🌐 MongoDB Setup

### Local MongoDB:
```bash
# Install MongoDB Community Edition
# Start MongoDB service
# Database: communi
# Default URI: mongodb://localhost:27017/communi
```

### MongoDB Atlas (Cloud):
1. Create account at mongodb.com/cloud/atlas
2. Create cluster
3. Get connection string
4. Update MONGODB_URI in .env

## 📧 Email Configuration

For email verification (optional):

```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
```

**Gmail App Password:**
1. Enable 2FA on Gmail
2. Generate App Password
3. Use that password in .env

## 🚨 Important Notes

1. **Email Verification** is optional in development
2. **Change JWT_SECRET** in production
3. **Use MongoDB Atlas** for production
4. **Enable rate limiting** for production
5. **Setup proper logging** for production

## 🐛 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED
Solution: Make sure MongoDB is running
```

### JWT Errors
```
Error: jwt must be provided
Solution: Include Authorization header with Bearer token
```

### CORS Errors
```
Solution: Check FRONTEND_URL in .env matches your frontend URL
```

## 📝 Development Tips

1. Use **Postman** or **Thunder Client** for API testing
2. Check **MongoDB Compass** for database visualization
3. Enable **nodemon** for auto-restart: `npm run dev`
4. Check logs for debugging: `console.log` statements
5. Use **.env** for all sensitive data

## 🚀 Production Deployment

### Option 1: Heroku
```bash
heroku create communi-backend
git push heroku main
heroku config:set MONGODB_URI=your_atlas_uri
heroku config:set JWT_SECRET=your_secret
```

### Option 2: Railway/Render
1. Connect GitHub repo
2. Set environment variables
3. Deploy automatically

### Option 3: VPS (DigitalOcean, AWS)
1. Setup Node.js on server
2. Install MongoDB or use Atlas
3. Use PM2 for process management
4. Setup Nginx reverse proxy

## 📄 License

MIT

## 👨‍💻 Author

Built for hackathon - CommUni Student Carpooling Platform

---

**Ready to roll! Start the server and connect your frontend!** 🎉
