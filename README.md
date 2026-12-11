# SiOL E-Commerce (Full-Stack Combined Repository)

Combined `client` (React + Vite) and `server` (Node.js + Express + MongoDB) repository configured for single-host deployment (e.g., Hostinger Node.js Web App).

## How It Works
- `npm install` runs `postinstall` to install dependencies in both `server/` and `client/`.
- `npm run build` builds the React frontend (`client/dist`) and compiles the Express backend (`server/dist`).
- `npm start` starts `server/dist/server.js`, which serves both the API routes (`/auth`, `/customer`, `/admin`, `/vendor`, `/health`, `/uploads`) and the built React SPA (`client/dist`) from the same origin.

## Hostinger Deployment Settings
- **Build Command:** `npm run build`
- **Start Command:** `npm start`
- **Environment Variables:** Copy all required variables from your server `.env` (e.g. `MONGO_URI`, `CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`, `CLOUDINARY_*`, `RAZORPAY_*`, `PORT`, etc.) into Hostinger's Environment Variables panel.
