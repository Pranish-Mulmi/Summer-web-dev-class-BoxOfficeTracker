# BoxOffice Tracker

Full-stack MERN app: React + Vite + Tailwind frontend, Express + MongoDB backend with JWT auth.

## Product walkthrough

### Landing page

BoxOffice Tracker opens with a movie-financial-analytics landing page that introduces the app’s core value: tracking box-office performance like a studio executive. Visitors can log in, create an account, or browse movies before signing up. The feature cards highlight ROI tracking, financial analytics, AI market insights, and user-owned movie contributions.

![BoxOffice Tracker landing page](./frontend/images/landing.png)

### Home dashboard

After sign-in, the home dashboard surfaces real-time analytics at a glance. It features the top-performing movie, its budget, revenue, profit, and ROI, plus summary cards for the total movie count, profitability rate, average ROI, and other financial metrics. Users can also open **My Movies** to manage their own contributions.

![BoxOffice Tracker home dashboard](./frontend/images/home.png)

### AI-generated box-office insights

The **AI Market Insights** panel uses Gemini to turn the app’s aggregated box-office data into clear, evidence-backed observations. Selecting **Generate Insights** can reveal genre revenue leaders, unusual ROI trends by year, and underperforming genres, with the supporting figures shown alongside each insight.

![AI-generated box-office revenue insights](./frontend/images/ai-insights.png)

## Structure

```
backend/    Express API (MongoDB via Mongoose, JWT auth)
frontend/   React app (Vite, Tailwind v4, Recharts)
```

## Setup

### 1. Backend

```bash
cd backend
npm install
```

Edit `.env` (copy from `.env.example` if starting fresh) and fill in:
```
PORT=5000
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=any_long_random_string
```

Seed the database with 5 sample movies (run once):
```bash
npm run seed
```

Start the API:
```bash
npm run dev
```
Runs at `http://localhost:5000`.

### 2. Frontend

In a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Runs at `http://localhost:5173` and talks to the backend at `http://localhost:5000` by default.

If you deploy the backend elsewhere, create `frontend/.env.production` with:
```
VITE_API_URL=https://your-deployed-backend-url
```

## Using the app

1. Register an account (top right).
2. Log in — you'll see your username and a Logout button.
3. Add a movie — it's saved to MongoDB immediately and will still be there after a refresh.
4. Only the person who added a movie can delete it.

## API quick reference (for Postman)

| Method | Route | Auth required |
|---|---|---|
| GET | `/api/movies` | no |
| GET | `/api/movies?yearFrom=2015&yearTo=2020` | no |
| GET | `/api/movies/top-roi` | no |
| GET | `/api/movies/by-genre-revenue` | no |
| GET | `/api/movies/genres/all` | no |
| POST | `/api/movies` | yes (`Authorization: Bearer <token>`) |
| PUT | `/api/movies/:id` | yes |
| DELETE | `/api/movies/:id` | yes, must be the movie's owner |
| POST | `/api/auth/register` | no |
| POST | `/api/auth/login` | no |
| GET | `/api/auth/me` | yes |

Get a token by calling `POST /api/auth/login` in Postman first, then set the `Authorization` header to `Bearer <the token you got back>` on the movie write requests.

## AI Insights (Week 7)

Requires a Gemini API key (free tier available at https://aistudio.google.com/apikey). Add it to `backend/.env`:
```
GEMINI_API_KEY=your_gemini_api_key
```
Then `POST /api/ai/insights` returns:
```json
[
  { "insight": "...", "supportingData": "..." },
  { "insight": "...", "supportingData": "..." },
  { "insight": "...", "supportingData": "..." }
]
```
The "Generate Insights" button on the dashboard calls this and renders the results.

## Deploying (Week 6)

**Backend → Render**
1. New Web Service → connect your GitHub repo → set root directory to `backend`.
2. Build command: `npm install` — Start command: `npm start`.
3. Add environment variables in the Render dashboard: `MONGO_URI`, `JWT_SECRET`, `GEMINI_API_KEY`.
4. Note the deployed URL (e.g. `https://boxoffice-api.onrender.com`).

**Frontend → Netlify**
1. New site from Git → set base directory to `frontend`.
2. Build command: `npm run build` — Publish directory: `frontend/dist`.
3. In `frontend/.env.production`, set `VITE_API_URL` to your Render URL from above, then redeploy (or set it as a Netlify environment variable instead).
4. The included `public/_redirects` file handles client-side routing so refreshing on any page doesn't 404.

**CI/CD**
`.github/workflows/ci.yml` runs on every push/PR to `main`: installs and builds the frontend, lints it, and installs the backend to catch missing dependencies before they reach production.

**Tagging a release**
```bash
git add .
git commit -m "v1.0 - full stack BoxOffice Tracker with AI insights"
git tag v1.0
git push origin main --tags
```
