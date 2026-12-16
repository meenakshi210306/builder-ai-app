# Builder AI

An AI-powered React website builder with a Node.js/Express backend and a React/Vite frontend. Describe a website or interactive app in natural language, watch files plan and generate in real time, preview and edit the code live with Sandpack, iterate via chat revisions, and publish or export the project.

## Live Demo

- **Frontend (Vercel):** https://builder-ai-app-pink.vercel.app
- **Backend API (Render):** https://builder-ai-server-4zz7.onrender.com

## Tech Stack

- **Frontend (`client/`)**: React 19, Vite, Tailwind CSS v4, React Router, Axios, Sandpack (`@codesandbox/sandpack-react`), JSZip
- **Backend (`server/`)**: Node.js, Express 5, Mongoose (MongoDB), JWT cookie authentication (`jsonwebtoken`, `bcrypt`), Vercel AI SDK (`ai`, `@ai-sdk/openai`) via OpenRouter, Zod

## Project Structure

```text
builder-ai/
├── client/          # React + Vite frontend
│   └── src/
│       ├── api/     # Axios client
│       ├── components/
│       ├── context/
│       ├── pages/
│       └── utils/
└── server/          # Express + MongoDB backend
    ├── config/      # Database connection
    ├── controllers/ # Auth, project, and chat handlers
    ├── middleware/  # JWT cookie auth middleware
    ├── models/      # User and Project Mongoose schemas
    ├── routes/      # /api/auth and /api/projects routes
    └── services/    # AI generation, prompts, schemas, code validator, diff
```

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- MongoDB Atlas or local MongoDB instance
- OpenRouter API key

### 1. Backend Setup

```bash
cd server
npm install
```

Create a `server/.env` file with:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
ORIGINS=http://localhost:5173
OPENROUTER_API_KEY=your_openrouter_api_key
OPENROUTER_MODEL=openrouter/free
```

Start the backend server:

```bash
npm run dev
```

### 2. Frontend Setup

```bash
cd client
npm install
```

Create a `client/.env` file with:

```env
VITE_BASE_URL=http://localhost:3000
```

Start the frontend dev server:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

## API Endpoints

- **Auth (`/api/auth`)**: `POST /register`, `POST /login`, `POST /logout`, `GET /me`
- **Projects (`/api/projects`)**: `POST /`, `GET /`, `GET /:id`, `DELETE /:id`, `PUT /:id/files`, `POST /:id/publish`, `GET /public/:id`, `POST /:id/chat`
