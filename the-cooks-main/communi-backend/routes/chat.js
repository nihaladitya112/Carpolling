const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  getMessages,
  sendMessage,
  getUserChats
} = require('../controllers/chatController');

// All routes require authentication
router.use(protect);

router.get('/my-chats', getUserChats);
router.get('/:rideId/messages', getMessages);
router.post('/:rideId/messages', sendMessage);

module.exports = router;
