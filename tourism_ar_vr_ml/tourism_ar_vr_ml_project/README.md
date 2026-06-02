# Tourism AR/VR + ML Demo (Frontend + Backend)

This project contains a React-ready frontend (in `frontend/`) and a Flask backend (in `backend/`) that implements a simple ML-based "safest route" predictor.

## Features included
- AR/VR preview using **A-Frame** (VR scene) and **&lt;model-viewer&gt;** (AR on supported mobiles).
- A simple ML predictor endpoint (`/api/predict`) implemented in Flask that loads `backend/model_weights.json`.
- Frontend `PredictPanel` calls `/api/predict` with `{traffic_density, crime_rate, time_of_day}` and displays the safety score and recommendation.

## Quick start (development)
1. Backend:
   - Create and activate a Python virtual environment.
   - `cd backend`
   - `pip install -r requirements.txt`
   - `python app.py`
   - Backend will run on `http://localhost:5000`

2. Frontend (development):
   - `cd frontend`
   - `npm install`
   - `npm start`
   - Open `http://localhost:3000` and the frontend will proxy API calls to your backend if configured in development.

3. Production (serve frontend from Flask):
   - Build frontend: `cd frontend && npm run build`
   - Start backend: `cd backend && python app.py`
   - The Flask server will serve the built frontend.

## Notes and next steps
- The ML model here is a small linear + sigmoid model with weights in `backend/model_weights.json`. Replace this with a trained model (pickled sklearn or TensorFlow) if you prefer.
- To add a true ML training pipeline, include `train.py` that outputs a pickle; you can then modify `app.py` to load that pickle.
- AR/VR: the included A-Frame scene is minimal. Replace the scene models or add interactions & hotspots to show tourist info.
- This project is a scaffold — customize UI, UX, and ML features (e.g., use map-matching, routing APIs, and richer datasets) to make production-ready.

Enjoy! — Delivered by ChatGPT
