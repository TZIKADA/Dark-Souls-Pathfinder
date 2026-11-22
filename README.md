# Dark Souls Navigator

Full-stack web app for Dark Souls fans — track boss/shortcut/key-item progress,
identify your location from surroundings, and play a guessing game with a
global leaderboard.

## Stack

- Backend: Express + MongoDB (Mongoose) + JWT (httpOnly cookie) + express-validator
- Frontend: React (Vite) + React Router + Context API + axios

## Run locally

### Backend

```bash
cd server
cp .env.example .env
npm install
npm run seed   # optional
npm run dev
```
