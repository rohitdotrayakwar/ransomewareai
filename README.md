# Ransomware AI SaaS Platform

An enterprise-grade, AI-powered Behavioral Ransomware Detection and Response Platform.
Built as a scalable SaaS product.

## Architecture & Components

- **Endpoint Agent** (`/agent`): Lightweight Python (mocking C++) agent that runs on Windows endpoints. Features: file entropy scanning, `vssadmin` hook detection, and process kill-switch capabilities.
- **Backend API** (`/backend`): High-performance FastAPI application handling endpoint telemetry grouping, RBAC, multitenancy, and WebSocket alerting via Redis Pub/Sub.
- **AI Detection Engine** (`/ml_engine`): Employs a Random Forest for structured anomalies and an LSTM model for sequence API call detection.
- **Frontend Dashboard** (`/frontend`): React Next.js app providing SOC analysts with deep real-time insights, entropy graphs, and endpoint status controls.

## Setup Instructions

1. **Backend**:
```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```

2. **Frontend**:
```bash
cd frontend
npm install
npm run dev
```

3. **Agent**:
```bash
cd agent
python agent.py
```
