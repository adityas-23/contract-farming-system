# Contract Farming Platform

## Fresher-Level Full-Stack Web App
**Tech Stack:** React.js (Frontend) | Node.js + Express.js (Backend) | MongoDB (Database) | Socket.io (Real-time Chat)

### 🎯 Features
- **Auth:** Secure register/login for Farmers & Buyers (JWT + bcrypt)
- **Farmer Dashboard:** Add products for contract sale (name, desc, price, qty, duration)
- **Buyer Dashboard:** Browse products, accept contracts (status: pending/accepted/rejected/completed)
- **Real-time Chat:** Private chat rooms per contract using Socket.io
- **Fair Trade:** Contract tracking, basic status updates
- Interview-ready: Clean code, comments, status tracking feature

### 🚀 Quick Setup & Run (5 mins)
1. **Clone/Navigate:** `cd c:/Users/adtiya/Desktop/lMS/Contract-Farming`
2. **Backend:**
   ```
   cd server
   npm install
   cp .env.example .env
   # Edit .env: MONGO_URI=mongodb://localhost:27017/contractfarming or Atlas URL
   # JWT_SECRET=your_secret_key
   npm run dev  # Runs on http://localhost:3001
   ```
3. **Frontend:**
   ```
   cd ../client
   npm install
   npm start  # Runs on http://localhost:3000
   ```
4. **MongoDB:** Install local MongoDB or use MongoDB Atlas (free tier)
5. **Test:** Register farmer/buyer → post product → accept → chat realtime!

### 📁 Structure
```
├── client/     # React app
├── server/     # Express + Socket.io + MongoDB
├── README.md
├── TODO.md     # Progress tracker
└── .gitignore
```

### 📖 API Docs (Postman ready)
- `POST /api/auth/register` {name, email, password, role}
- `POST /api/auth/login` {email, password}
- `GET /api/products`
- `POST /api/products` {name, desc...} (farmers only)
- `POST /api/contracts/accept/:productId`
- `GET /api/contracts`
- `GET /api/messages/:contractId`

### 🔌 Socket Events
- `join-room` {contractId}
- `send-message` {contractId, message}
- `receive-message`

### 🌐 Deployment
- Backend: Render (free)
- Frontend: Vercel/Netlify
- DB: MongoDB Atlas

### For Interview
- Explain: Monorepo benefits, Socket rooms logic, JWT flow, Mongoose relations
- Extra: Contract status tracking (impresses!)

Built by BLACKBOXAI for final-year fresher demo project.

