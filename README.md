# AI-Based Smart Nutrition & Food Analysis Mobile App

## Project Overview
This repository contains a starter implementation for a 1-year Minor + Major project that detects food from images, estimates nutrition, and provides basic health recommendations.

## Tech Stack
- Mobile: React Native (Expo), TypeScript, React Navigation, Zustand
- Backend: FastAPI (Python), Pydantic
- Planned AI: Cloud Vision/Rekognition (phase 1), YOLOv8/EfficientNet (phase 2)
- Planned Nutrition Data: USDA FoodData Central
- Planned Database: PostgreSQL + Redis

## Repository Structure
- `mobile/`: Expo app with core screens and state management
- `backend/`: FastAPI service with starter routes and placeholders
- `docs/`: architecture and 1-year roadmap

## Quick Start

### 1) Backend
```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```
Backend URL: `http://localhost:8000`
Health check: `GET /api/v1/health`

### 2) Mobile
```bash
cd mobile
npm install
npm run start
```
Use Expo Go or emulator for Android/iOS.

## Current Scope Implemented
- Base mobile UI flow:
  - Dashboard
  - Capture screen
  - Confirm meal
  - History
- Base backend API:
  - `GET /api/v1/health`
  - `POST /api/v1/analyze` (placeholder)
  - `POST /api/v1/log-meal` (placeholder)
- Starter recommendation logic and nutrition estimation placeholders

## Next Build Steps
1. Integrate image capture/upload from mobile to backend `/analyze`.
2. Connect USDA API for real nutrition lookup.
3. Add PostgreSQL schemas for users, meals, goals, and history.
4. Add authentication (Firebase/Auth0).
5. Train or integrate production food detection model.
6. Build personalized recommendation engine and weekly analytics dashboard.
# nutrition_app
