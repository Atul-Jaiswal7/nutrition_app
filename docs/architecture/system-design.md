# System Architecture

## High-Level Components
1. Mobile App (React Native + Expo)
- Capture food image
- Confirm quantity and serving size
- View nutrition insights and trends

2. Backend API (FastAPI)
- Receives image and metadata
- Runs food detection service
- Maps detected items to nutrition database
- Generates recommendations

3. AI Layer
- Phase 1: Cloud API-based food recognition
- Phase 2: Fine-tuned custom model (YOLOv8/EfficientNet)

4. Data Layer
- PostgreSQL for user data and meal logs
- Redis for caching and background tasks

5. External Integrations
- USDA FoodData Central for nutrition facts
- Authentication provider (Firebase/Auth0)

## Request Flow
1. User captures meal image in mobile app.
2. Mobile sends image to `POST /api/v1/analyze`.
3. Backend detection service identifies candidate food items.
4. Nutrition service calculates calories and macros.
5. Recommendation service generates health suggestions.
6. User confirms and logs meal via `POST /api/v1/log-meal`.
7. Dashboard aggregates daily and weekly trends.

## Scaling Notes
- Use Celery + Redis for asynchronous analysis jobs.
- Cache frequent nutrition lookups.
- Add model versioning for AI inference reproducibility.
- Add observability (Sentry + metrics).
