# MediIntel AI — Run Instructions

## Prerequisites
- **Python 3.10+**
- **Node.js 18+**
- **pip**

---

## ① Install Backend Dependencies

```bash
cd /Users/datascientist/Downloads/AI_Work/MediIntel_AI/backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python -m spacy download en_core_web_sm
```

> ⚠️ **Note:** The backend uses `spacy`, `pandas`, and `scikit-learn` for medical diagnosis logic.

---

## ② Start the Backend (Flask)

```bash
cd /Users/datascientist/Downloads/AI_Work/MediIntel_AI/backend
source venv/bin/activate
python app.py
```

- **Port:** 5001
- **API Base:** `http://localhost:5001`
- **Initial Training:** The server will automatically train its ML models on the first run using the dataset in the `data/` folder. This may take a few seconds.

---

## ③ Start the Frontend (Vite + React)

In a **new terminal**:

```bash
cd /Users/datascientist/Downloads/AI_Work/MediIntel_AI/frontend
npm install
npm run dev
```

- **App available at:** `http://localhost:5173`

---

## Key Features
- **Smart Diagnosis:** NLP-driven symptom extraction and disease prediction.
- **Explainable AI:** Uses SHAP values to explain why a specific diagnosis was made.
- **Patient History:** Secure JWT-based authentication to track longitudinal health data.
- **Real-time Analytics:** Interactive dashboards for health trends.

---

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | User registration |
| POST | `/api/auth/login` | User login (JWT) |
| POST | `/api/diagnosis/diagnose` | Submit symptoms for AI analysis |
| GET | `/api/diagnosis/history` | Retrieve user scan history |
