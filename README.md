# Bushra Chicken Centre - Real-time Fullstack App

A premium, real-time chicken delivery and management application built with Next.js and Node.js.

## 🚀 Tech Stack

### Frontend
- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **State Management**: [Zustand](https://zustand-demo.pmnd.rs/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Real-time**: [Socket.io-client](https://socket.io/docs/v4/client-api/)
- **Icons**: [Lucide React](https://lucide.dev/)

### Backend
- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express.js](https://expressjs.com/)
- **Real-time**: [Socket.io](https://socket.io/)
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: Bcrypt.js (Password hashing)

### Database
- **Local (Zero-Config)**: Custom JSON Persistence Layer (`backend/utils/jsonDb.js`). Data is stored in `backend/data/*.json`.
- **Production (Recommended)**: [MongoDB Atlas](https://www.mongodb.com/atlas/database) (Fully supported via environment variables).

---

## 🛠️ Getting Started

### 1. Installation
Install dependencies for both frontend and backend:
```bash
# Frontend
cd frontend
npm install

# Backend
cd backend
npm install
```

### 2. Environment Setup
Create a `.env` file in `backend/` and a `.env.local` file in `frontend/`. Refer to [env_template.md](C:\Users\DELL\.gemini\antigravity\brain\98ae3bf1-68af-4205-81cc-32cedf32b0e6\env_template.md) for required keys.

### 3. Run Locally
```bash
# Start Backend
cd backend
npm run dev

# Start Frontend
cd frontend
npm run dev
```

---

## 🌐 Deployment Ready

### Backend (e.g., Render, Railway, DigitalOcean)
1. Set the environment variables in your hosting provider's dashboard.
2. The server listens on a dynamic port provided by the hosting environment.
3. **Note**: If using the JSON database, deploy to a persistent disk or VPS. For serverless/ephemeral hosts, switch to **MongoDB Atlas**.

### Frontend (e.g., Vercel, Netlify)
1. Connect your GitHub repository.
2. Set `NEXT_PUBLIC_API_URL` to your deployed backend URL.
3. Build command: `npm run build`.
