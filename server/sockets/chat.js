// Socket.io Chat Logic - Real-time per contract room
const Message = require('../models/Message');

let userSockets = new Map(); // Track user -> socketId

const setupSockets = (io) => {
  io.use(async (socket, next) => {
    // Optional: Auth socket (JWT from frontend)
    const token = socket.handshake.auth.token;
    if (token) {
      // Decode token (simplified, full auth optional for demo)
      socket.userId = 'decoded_user_id'; // Placeholder
    }
    next();
  });

  io.on('connection', (socket) => {
    console.log('🔌 User connected:', socket.id);

    // Join contract chat room
    socket.on('join-room', async ({ contractId, userId }) => {
      socket.join(contractId);
      userSockets.set(userId, socket.id);
      console.log(`User ${userId} joined room ${contractId}`);
      
      // Send previous messages
      const messages = await Message.find({ contract: contractId })
        .populate('sender', 'name')
        .sort({ createdAt: -1 })
        .limit(50);
      socket.emit('load-messages', messages.reverse());
    });

    // Send message
    socket.on('send-message', async ({ contractId, message, senderId }) => {
      try {
        const newMessage = new Message({
          contract: contractId,
          sender: senderId,
          message
        });
        await newMessage.save();
        await newMessage.populate('sender', 'name');

        // Broadcast to room
        io.to(contractId).emit('receive-message', newMessage);
      } catch (err) {
        socket.emit('error', 'Message save failed');
      }
    });

    socket.on('disconnect', () => {
      for (let [userId, id] of userSockets.entries()) {
        if (id === socket.id) userSockets.delete(userId);
      }
      console.log('🔌 User disconnected:', socket.id);
    });
  });
};

module.exports = setupSockets;

