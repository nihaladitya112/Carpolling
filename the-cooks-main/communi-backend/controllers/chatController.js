const Chat = require('../models/Chat');
const Ride = require('../models/Ride');

// @desc    Get messages for a ride
// @route   GET /api/chat/:rideId/messages
// @access  Private
exports.getMessages = async (req, res, next) => {
  try {
    const { rideId } = req.params;

    const chat = await Chat.findOne({ ride: rideId })
      .populate('messages.sender', 'name email')
      .populate('participants', 'name email');

    if (!chat) {
      // Create chat if it doesn't exist
      const ride = await Ride.findById(rideId);
      if (!ride) {
        return res.status(404).json({
          status: 'error',
          message: 'Ride not found'
        });
      }

      const newChat = await Chat.create({
        ride: rideId,
        participants: [ride.driver, ...ride.passengers]
      });

      return res.status(200).json({
        status: 'success',
        messages: [],
        chat: newChat
      });
    }

    // Check if user is participant
    if (!chat.participants.some(p => p._id.toString() === req.user._id.toString())) {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to view this chat'
      });
    }

    res.status(200).json({
      status: 'success',
      messages: chat.messages,
      chat
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Send a message
// @route   POST /api/chat/:rideId/messages
// @access  Private
exports.sendMessage = async (req, res, next) => {
  try {
    const { rideId } = req.params;
    const { text } = req.body;

    const chat = await Chat.findOne({ ride: rideId });

    if (!chat) {
      return res.status(404).json({
        status: 'error',
        message: 'Chat not found'
      });
    }

    // Check if user is participant
    if (!chat.participants.includes(req.user._id)) {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to send messages in this chat'
      });
    }

    // Add message
    const message = {
      sender: req.user._id,
      text,
      readBy: [req.user._id]
    };

    chat.messages.push(message);
    chat.lastMessage = text;
    chat.lastMessageAt = new Date();
    await chat.save();

    // Populate sender info
    await chat.populate('messages.sender', 'name email');

    const newMessage = chat.messages[chat.messages.length - 1];

    // Emit socket event
    const io = req.app.get('io');
    io.to(`ride-${rideId}`).emit('new-message', {
      rideId,
      message: newMessage
    });

    res.status(201).json({
      status: 'success',
      message: newMessage
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user's chats
// @route   GET /api/chat/my-chats
// @access  Private
exports.getUserChats = async (req, res, next) => {
  try {
    const chats = await Chat.find({
      participants: req.user._id,
      isActive: true
    })
    .populate('ride', 'from to date time status')
    .populate('participants', 'name email')
    .sort({ lastMessageAt: -1 });

    res.status(200).json({
      status: 'success',
      count: chats.length,
      chats
    });
  } catch (error) {
    next(error);
  }
};
