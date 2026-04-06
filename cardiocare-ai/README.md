# CardioCare AI

Full-stack cardiac risk assessment platform with React + Spring Boot + Flask ML microservice.

## Project structure

- `frontend`: React 18 + Vite + Tailwind CSS
- `backend`: Spring Boot 3 (Java 17, JWT auth, PostgreSQL, PDF reports)
- `ml-service`: Flask + scikit-learn ensemble predictor
- `docker-compose.yml`: Local multi-service orchestration

## Local run order

1. Start PostgreSQL:
   - `docker-compose up postgres`
2. Start ML service:
   - `cd ml-service`
   - `pip install -r requirements.txt`
   - `python app.py`
3. Start backend:
   - `cd backend`
   - `mvn spring-boot:run`
4. Start frontend:
   - `cd frontend`
   - `npm install`
   - `npm run dev`

App URL: `http://localhost:5173`

## Docker all services

- From root:
  - `docker-compose up --build`

## API overview

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `POST /api/v1/predictions/predict` (JWT required)
- `GET /api/v1/predictions/history` (JWT required)
- `GET /api/v1/predictions/{id}` (JWT required)
- `DELETE /api/v1/predictions/{id}` (JWT required)
- `GET /api/v1/predictions/{id}/report` (JWT required)

## Notes

- JWT token is stored in `localStorage` by the frontend.
- ML service runs on port `5001` and backend on `8080`.
- PDF reports are generated with iText 7.
