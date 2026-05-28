# Food First

Food First is a full-stack health, wellness, and food recommendation website that helps users find real-food ideas based on lifestyle groups and daily wellness concerns. It also includes an AI-powered community resource locator for finding nearby sample food, healthcare, mental health, housing, student support, and transportation resources using plain English.

Food First is for general wellness education and community resource discovery. It does not provide medical advice, diagnosis, treatment, or cure claims.

## Features

- Browse food ideas by lifestyle group: Students, Gym People, Office Workers, Blue Collar Workers, Elderly, and Baby/Kids.
- Browse by daily wellness concern, including low energy, brain fog, hard to fall asleep, stress, digestion support, muscle recovery, hydration, and immune support.
- Save favorite food cards with LocalStorage.
- Ask natural-language wellness questions and receive safe, general food suggestions.
- Search for community support resources in plain English, including nationwide locator tools for users anywhere in the United States.
- View matched resources as cards and interactive map markers with React Leaflet. Nationwide locator cards are included for food, healthcare, mental health, housing, student support, transportation, and general referrals.
- FastAPI backend with optional OpenAI integration and fallback keyword matching.
- Safety-first language and clear medical/resource disclaimers.

## Tech Stack

Frontend: React, Vite, Tailwind CSS, React Router, React Leaflet, Leaflet, LocalStorage.

Backend: FastAPI, Pydantic, python-dotenv, Uvicorn, CORS middleware, optional OpenAI API integration.

## Folder Structure

```text
food-first/
  README.md
  .gitignore
  frontend/
    package.json
    index.html
    vite.config.js
    postcss.config.js
    tailwind.config.js
    .env.example
    src/
      main.jsx
      App.jsx
      index.css
      api/client.js
      data/fallbackData.js
      components/
      pages/
  backend/
    requirements.txt
    .env.example
    app/
      main.py
      models.py
      data.py
      ai_service.py
      matcher.py
```

## Run the Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Mac/Linux activation:

```bash
source venv/bin/activate
```

The backend runs at `http://localhost:8000`.

Health check:

```bash
curl http://localhost:8000/health
```

## Run the Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at `http://localhost:5173`.

## Environment Variables

Backend: create `backend/.env` from `backend/.env.example`.

```env
OPENAI_API_KEY=
FRONTEND_URL=http://localhost:5173
```

Frontend: create `frontend/.env` from `frontend/.env.example`.

```env
VITE_API_BASE_URL=http://localhost:8000
```

The app runs without an OpenAI key by using fallback keyword matching.

## API Endpoints

- `GET /health`
- `GET /api/categories`
- `GET /api/problems`
- `GET /api/foods`
- `POST /api/recommend`
- `GET /api/resources`
- `POST /api/resources/match`

## Deployment Notes

Vercel frontend:
- Project root: `frontend`
- Build command: `npm run build`
- Output directory: `dist`
- Add `VITE_API_BASE_URL` pointing to the deployed backend URL.

Render backend:
- Project root: `backend`
- Build command: `pip install -r requirements.txt`
- Start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
- Add `FRONTEND_URL` with the deployed Vercel URL.
- Add `OPENAI_API_KEY` only if using OpenAI-powered classification.

## Resume-Ready Bullet Points

- Built Food First, a React/Vite/Tailwind wellness recommendation website that helps users browse real-food suggestions by lifestyle group and daily wellness concern.
- Implemented reusable components, React Router navigation, LocalStorage saved items, and structured JSON data models for categories, concerns, foods, and community resources.
- Developed a FastAPI backend with recommendation and resource-matching endpoints, including fallback keyword classification and optional AI-powered natural-language search.
- Integrated an interactive map-based resource locator using React Leaflet to display food assistance, healthcare, mental health, housing, and student support resources.
- Added safety-focused wellness wording and medical disclaimers to avoid diagnosis, treatment, or cure claims.

## Disclaimer

Food First provides general wellness information only and is not medical advice. It does not diagnose, treat, cure, or prevent any disease or condition. Foods and routines mentioned on this site may support general wellness for some people, but individual needs vary. Talk to a qualified healthcare professional before making major diet or lifestyle changes, especially for children, older adults, pregnancy, allergies, chronic conditions, medications, or urgent symptoms.

Community resource data is sample data for demonstration and may not be official, complete, or current. Please verify hours, eligibility, services, and costs before visiting. If this is an emergency, call 911 or local emergency services.

