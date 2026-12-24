# Durga Portfolio

- `frontend/` React + Vite + Tailwind
- `backend/`  Node + Express + MongoDB Atlas (contact form)

## Run (rendu terminals)

Backend:

    cd backend
    npm install
    cp .env.example .env    # Windows: copy .env.example .env  (MONGO_URI pettandi)
    npm run dev             # http://localhost:5000

Frontend:

    cd frontend
    npm install
    npm run dev             # http://localhost:5173

## Deploy
- Backend (Render): Root Directory `backend`, build `npm install`, start `npm start`.
  Env: `MONGO_URI`, `CLIENT_URL` (frontend URL, chivara `/` lekunda).
- Frontend: Root Directory `frontend`, build `npm run build`, output `dist`.
  Env: `VITE_API_URL` (backend URL).
