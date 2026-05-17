# MindScribe — MERN SPA + ML API

Single-page application built with **MongoDB**, **Express**, **React**, and **Node.js**, integrating Hugging Face machine learning models for:

- **Sentiment analysis**
- **Text summarization**
- **Toxicity detection**

## Requirements checklist

| Requirement | Implementation |
|-------------|----------------|
| React SPA | Vite + React (`client/`) |
| Express backend | `server/` REST API |
| AI features | Sentiment, summarize, toxicity via Hugging Face |
| Secure API keys | `HUGGINGFACE_API_KEY` in `server/.env` only |
| Loading spinner | `Spinner.jsx` on each request |
| Error handling | Client + server validation and error responses |
| Input validation | `express-validator` + client-side checks |
| Deployment | Render (full stack) or Vercel + Render split |

## Quick start

### 1. Get a Hugging Face token

1. Create a free account at [huggingface.co](https://huggingface.co)
2. Create a **fine-grained** token with **Inference Providers** permission:  
   [Create token (recommended link)](https://huggingface.co/settings/tokens/new?ownUserPermissions=inference.serverless.write&tokenType=fineGrained)
3. Copy the token (starts with `hf_`)

### 2. Configure environment

```bash
cd server
copy .env.example .env
```

Edit `server/.env`:

```env
PORT=5000
HUGGINGFACE_API_KEY=hf_your_token_here
MONGODB_URI=mongodb://127.0.0.1:27017/mindscribe
CLIENT_URL=http://localhost:5173
```

MongoDB is optional — the app runs without it; history just won’t persist.

### 3. Install and run

```bash
# From project root
npm install
cd server && npm install
cd ../client && npm install

# Terminal 1 — API
cd server
npm run dev

# Terminal 2 — React
cd client
npm run dev
```

Open **http://localhost:5173**

## Project structure

```
├── client/          React SPA (Vite)
├── server/          Express API + MongoDB
├── package.json     Root scripts
├── render.yaml      Render deployment
└── vercel.json      Vercel frontend (optional)
```

## API endpoints

| Method | Path | Body |
|--------|------|------|
| GET | `/api/health` | — |
| POST | `/api/ml/sentiment` | `{ "text": "..." }` |
| POST | `/api/ml/summarize` | `{ "text": "..." }` (min 50 chars) |
| POST | `/api/ml/toxicity` | `{ "text": "..." }` |
| GET | `/api/history` | — |

## Deploy

### Option A — Render (recommended, one service)

1. Push this repo to GitHub
2. [Render](https://render.com) → New **Web Service** → connect repo
3. Use `render.yaml` or set:
   - **Root directory:** `server`
   - **Build:** `npm install && cd ../client && npm install && npm run build`
   - **Start:** `node index.js`
4. Add env vars: `HUGGINGFACE_API_KEY`, `MONGODB_URI` (MongoDB Atlas), `NODE_ENV=production`, `CLIENT_URL=https://your-app.onrender.com`
5. In production, Express serves the built React app from `client/dist`

### Option B — Vercel (frontend) + Render (API)

1. Deploy `server/` to Render; note the URL
2. Deploy `client/` to Vercel; set `VITE_API_URL=https://your-api.onrender.com`
3. Update `vercel.json` rewrite with your Render URL

## Tech stack

- **Frontend:** React 19, Vite, CSS
- **Backend:** Node.js, Express, express-validator, rate limiting
- **Database:** MongoDB + Mongoose (analysis history)
- **ML:** Hugging Face Inference API (keys never exposed to browser)

## License

MIT — for educational / assignment use.
