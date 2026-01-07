# AI-driven Travel Planner (React + Django)

This repository contains a simple, beginner-friendly travel planning & recommendation app:
- Backend: Django + Django REST Framework (serves destinations and a simple recommender).
- Frontend: React (simple UI to input preferences and show recommendations).

Quick structure:
- backend/ — Django project and API
- frontend/ — React app

Run backend
1. Create & activate a Python virtualenv:
   - python -m venv venv
   - source venv/bin/activate   (macOS / Linux)
   - venv\Scripts\activate      (Windows)

2. Install dependencies:
   - pip install -r backend/requirements.txt

3. Run migrations and start server:
   - cd backend
   - python manage.py migrate
   - python manage.py runserver

The backend API will be available at http://localhost:8000/api/

Run frontend (development)
1. cd frontend
2. Install dependencies:
   - npm install
3. Start dev server:
   - npm start

The frontend dev server proxies API requests to the backend (see package.json proxy). Open http://localhost:3000

Notes
- The recommender is implemented in backend/api/recommender.py and uses a small sample dataset in backend/api/destinations.json. It's intentionally simple so you can read/modify it easily.
- To add more destinations: edit backend/api/destinations.json or create an admin interface.

---
