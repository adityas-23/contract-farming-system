const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const http = require('http');
const socketIo = require('socket.io');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const server = http.createServer(app);

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.ORIGIN || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());

// Basic route
app.get('/', (req, res) => {
  res.json({ message: 'Contract Farming Backend API - Ready! 🚀' });
});

// Routes placeholder (will add later)
// Graceful route loading (handles missing routes)
try {
  app.use('/api/auth', require('./routes/auth'));
} catch (e) { console.log('Auth routes loading...' ); }
try {
  app.use('/api/products', require('./routes/products'));
} catch (e) { console.log('Products routes loading...' ); }
try {
  app.use('/api/contracts', require('./routes/contracts'));
} catch (e) { console.log('Contracts routes loading...' ); }
try {
  app.use('/api/messages', require('./routes/messages'));
} catch (e) { console.log('Messages routes loading...' ); }

// MongoDB Connect
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.error('❌ MongoDB Error:', err));

// Socket.io Setup (basic - enhanced later)
const io = socketIo(server, {
  cors: {
    origin: process.env.ORIGIN || 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
});

// Socket.io Chat setup
const setupSockets = require('./sockets/chat');
setupSockets(io);

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

module.exports = { app, io };

