# 🏥 MediIntel AI: Intelligent Medical Diagnosis & Analysis

![MediIntel AI Banner](https://img.shields.io/badge/AI-Medical_Diagnosis-blueviolet?style=for-the-badge&logo=mediamarkt)
![Python](https://img.shields.io/badge/Python-3.10+-3776AB?style=for-the-badge&logo=python&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**MediIntel AI** is a cutting-edge, end-to-end medical diagnosis system that leverages Natural Language Processing (NLP) and Machine Learning to provide accurate disease predictions based on patient symptoms. Featuring a premium glassmorphic interface and Explainable AI (XAI), it bridges the gap between complex medical data and user-friendly health insights.

---

## 🌟 Key Features

- **🧠 Smart Diagnosis Pipeline:** Uses advanced NLP (SpaCy) for symptom extraction and Scikit-learn for multi-model disease prediction.
- **🔍 Explainable AI (XAI):** Powered by **SHAP**, providing transparency by explaining which symptoms most influenced the diagnosis.
- **📊 Real-time Health Analytics:** Interactive dashboards to track longitudinal health data and disease trends.
- **🔒 Secure Authentication:** Robust user management with JWT-based sessions and encrypted data storage.
- **🎨 Premium UI/UX:** A modern, glassmorphic React interface optimized for performance and visual excellence.

---

## 🛠️ Tech Stack

### Backend (The Brain)
- **Framework:** Flask (Python)
- **Database:** SQLite with SQLAlchemy ORM
- **AI/ML:** Scikit-learn, Pandas, NumPy
- **NLP:** SpaCy (en_core_web_sm)
- **XAI:** SHAP (SHapley Additive exPlanations)
- **Security:** Flask-Bcrypt, Flask-JWT-Extended

### Frontend (The Interface)
- **Framework:** React.js (Vite)
- **Styling:** Vanilla CSS (Custom Glassmorphism)
- **Icons:** Lucide-React
- **Routing:** React Router DOM

---

## 🚀 Getting Started

### Prerequisites
- Python 3.10 or higher
- Node.js 18 or higher
- npm or yarn

### 1. Backend Setup
```bash
cd backend
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python -m spacy download en_core_web_sm
python app.py
```
*The backend runs on `http://localhost:5001`.*

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
*The application will be available at `http://localhost:5173`.*

---

## 🛣️ API Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Create a new account |
| `POST` | `/api/auth/login` | Authenticate and receive JWT |
| `POST` | `/api/diagnosis/diagnose` | Submit symptoms for AI analysis |
| `GET` | `/api/diagnosis/history` | Fetch user's diagnostic history |
| `POST` | `/api/admin/train` | Trigger ML model retraining |

---

## 📸 Screenshots

*(Add your screenshots here to showcase the premium glassmorphic design!)*

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## 📄 License

This project is licensed under the MIT License.

---

Developed with ❤️ by [Umed Ali](https://github.com/UmedAli123)
