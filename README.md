# 🌾 FarmCare

An AI-powered farm management platform built for Indian farmers. FarmCare brings together plant disease detection, pest identification, soil analysis, live crop prices, land & equipment listings, government schemes, and a community forum — all in one place.

---

## Features

| Module | Description |
|--------|-------------|
| 🌿 **Disease Detection** | Upload a plant leaf photo — AI identifies the disease and recommends treatment |
| 🐛 **Pest Identification** | Upload a pest/insect photo — AI identifies the pest and suggests action |
| 🌱 **Soil Analysis** | Enter soil readings (pH, N, P, K, moisture) — get crop suitability and recommendations |
| 📈 **Crop Price Prediction** | Live mandi prices from AGMARKNET (data.gov.in) by crop, state, and district |
| 🏡 **Land Listings** | Post or browse land available for lease |
| 🚜 **Equipment Rental** | Post or browse farm equipment available for rent |
| 📋 **Prediction History** | All your past disease, pest, and soil analyses saved to your account |
| 💬 **Community Forum** | Post questions and replies with other farmers |
| 💰 **Government Schemes** | Browse real Indian agricultural schemes (PM-KISAN, PMFBY, KCC, and more) |
| 👤 **Profile** | Update your name or change your password |

---

## Tech Stack

**Backend** — Spring Boot 3.2.5, Spring Security 6, Spring Data JPA, H2 (file-based), JWT (jjwt 0.12.3), Lombok

**Frontend** — React 18, Vite, Tailwind CSS v4, Axios, React Router v7

**AI Service** — Python Flask, HuggingFace Transformers (MobileNetV2 models), Pillow

---

## Prerequisites

| Tool | Version | Install |
|------|---------|---------|
| Java | 17 | `brew install openjdk@17` |
| Maven | 3.x | `brew install maven` |
| Node.js | 18+ | [nodejs.org](https://nodejs.org) |
| Python | 3.10+ | [python.org](https://python.org) |

---

## Setup

### 1. Clone the repo

```bash
git clone https://github.com/GruheshKurra/farmcare-app.git
cd farmcare-app
```

### 2. Install frontend dependencies

```bash
cd frontend
npm install
cd ..
```

### 3. Set up the Python AI service

```bash
cd ai-service
python3 -m venv venv
source venv/bin/activate
pip install flask transformers pillow torch torchvision
deactivate
cd ..
```

> **First run only:** The AI models (~200 MB each) will download automatically into `ai-service/models/` when the Flask service starts. This takes 2–5 minutes depending on your connection.

### 4. Configure environment

Open `backend/src/main/resources/application.properties` and update:

```properties
# Optional: Get a free API key from https://data.gov.in for live crop prices
price.api.key=YOUR_DATAGOV_API_KEY_HERE
```

If you skip this, the app works fully — the Crop Price page will show a setup guide instead.

---

## Running the App

### One command (recommended)

```bash
chmod +x start.sh
./start.sh
```

This starts all three services in the background. Logs are written to `logs/`.

| Service | URL | Note |
|---------|-----|------|
| React frontend | http://localhost:3000 | Opens in browser |
| Spring Boot API | http://localhost:8080 | REST API |
| Flask AI service | http://localhost:5001/health | AI predictions |

Wait ~60 seconds for Spring Boot to finish starting. Flask takes 2–3 minutes on first run while models download.

### Stop all services

```bash
lsof -ti:3000,5001,8080 | xargs kill -9
```

### Run services individually

```bash
# Terminal 1 — AI service
cd ai-service && source venv/bin/activate && python app.py

# Terminal 2 — Backend
cd backend && JAVA_HOME=/opt/homebrew/opt/openjdk@17 mvn spring-boot:run

# Terminal 3 — Frontend
cd frontend && npm run dev
```

---

## Project Structure

```
farmcare-app/
├── backend/                    ← Spring Boot application
│   ├── src/main/java/com/farmcare/
│   │   ├── controller/         ← REST endpoints
│   │   ├── service/            ← Business logic
│   │   ├── model/              ← JPA entities
│   │   ├── repository/         ← Spring Data repositories
│   │   ├── dto/                ← Request/response objects
│   │   ├── security/           ← JWT filter, UserDetailsService
│   │   └── config/             ← Security, CORS, beans
│   └── src/main/resources/
│       ├── application.properties
│       └── data.sql            ← Seed data (government schemes)
│
├── frontend/                   ← React + Vite application
│   └── src/
│       ├── pages/              ← One file per page/module
│       ├── components/         ← Navbar, ProtectedRoute
│       ├── context/            ← Auth context (JWT)
│       └── api/axios.js        ← Axios instance with JWT interceptor
│
├── ai-service/                 ← Flask AI sidecar
│   ├── app.py                  ← Disease + pest prediction endpoints
│   └── models/                 ← Downloaded model weights (gitignored)
│
└── start.sh                    ← Single command to start everything
```

---

## API Overview

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | ✗ | Register new user |
| POST | `/api/auth/login` | ✗ | Login, returns JWT |
| GET | `/api/auth/profile` | ✓ | Get current user |
| PUT | `/api/auth/profile` | ✓ | Update name / password |
| POST | `/api/disease/detect` | ✓ | Detect plant disease (multipart image) |
| POST | `/api/pest/detect` | ✓ | Detect pest (multipart image) |
| POST | `/api/soil/analyze` | ✓ | Analyze soil readings |
| GET | `/api/price` | ✓ | Live crop prices from AGMARKNET |
| GET | `/api/price/status` | ✗ | Check if API key is configured |
| GET | `/api/history` | ✓ | Get user's prediction history |
| GET/POST | `/api/land` | ✓ | Land listings |
| GET/POST | `/api/equipment` | ✓ | Equipment listings |
| GET/POST | `/api/community/posts` | ✓ | Community posts |
| GET | `/api/schemes` | ✗ | Government schemes |

---

## Database

Uses **H2 file-based database** — no setup required. The database is created automatically at `backend/data/farmcaredb` on first run and persists between restarts.

To inspect the database:
1. Open http://localhost:8080/h2-console
2. JDBC URL: `jdbc:h2:file:./data/farmcaredb`
3. Username: `sa` | Password: *(leave blank)*

---

## AI Models

| Model | Task | Source |
|-------|------|--------|
| `linkanjarad/mobilenet_v2_1.0_224-plant-disease-identification` | Plant disease | HuggingFace |
| `dima806/farm_insects_image_detection` | Pest/insect identification | HuggingFace |

Models are downloaded on first start and cached in `ai-service/models/` (gitignored).

---

## License

MIT
