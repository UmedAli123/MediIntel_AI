from extensions import db
from datetime import datetime

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(128), nullable=False)
    role = db.Column(db.String(20), default='patient') # patient, admin, doctor
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    diagnoses = db.relationship('Diagnosis', backref='patient', lazy=True)

class Diagnosis(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    input_text = db.Column(db.Text, nullable=False)
    extracted_symptoms = db.Column(db.String(255))
    predicted_disease = db.Column(db.String(100))
    confidence_score = db.Column(db.Float)
    explanation = db.Column(db.Text)
    recommendations = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class SymptomDictionary(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    standard_name = db.Column(db.String(100), unique=True, nullable=False)
    synonyms = db.Column(db.Text) # Comma-separated synonyms
    severity_weight = db.Column(db.Integer, default=1) # 1, 2, 3
