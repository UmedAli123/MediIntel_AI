from flask import Flask, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_bcrypt import Bcrypt
from flask_jwt_extended import JWTManager
from flask_cors import CORS
from dotenv import load_dotenv
import os
import sys

# Add current directory to path so imports work
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from extensions import db, bcrypt, jwt

load_dotenv()

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///medical_diagnosis.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['JWT_SECRET_KEY'] = os.getenv('JWT_SECRET_KEY', 'super-secret-key')

db.init_app(app)
bcrypt.init_app(app)
jwt.init_app(app)
CORS(app)

# Import blueprints
from routes.auth import auth_bp
from routes.diagnosis import diagnosis_bp
from services.ml_engine import ml_engine

app.register_blueprint(auth_bp, url_prefix='/api/auth')
app.register_blueprint(diagnosis_bp, url_prefix='/api/diagnosis')

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({"status": "healthy", "message": "MediIntel AI API is running"}), 200

@app.route('/api/admin/train', methods=['POST'])
def train_models():
    results = ml_engine.train_all()
    return jsonify({"message": "Models trained successfully", "results": results}), 200

if __name__ == '__main__':
    with app.app_context():
        db.create_all()
        # Initial training
        print("Training models...")
        ml_engine.train_all()
    app.run(debug=True, port=5001)
