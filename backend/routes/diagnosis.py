from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from services.nlp_engine import nlp_engine
from services.ml_engine import ml_engine
from services.hybrid_logic import hybrid_logic
from models import Diagnosis, db

diagnosis_bp = Blueprint('diagnosis', __name__)

@diagnosis_bp.route('/diagnose', methods=['POST'])
@jwt_required()
def diagnose():
    data = request.get_json()
    input_text = data.get('symptoms')
    severity_manual = data.get('severity') # Optional override from UI
    duration = data.get('duration', 1)
    
    if not input_text:
        return jsonify({"message": "Please enter your symptoms"}), 400
        
    # 1. NLP Extraction
    extracted_symptoms, extracted_severity = nlp_engine.extract_symptoms(input_text)
    
    # Use manual severity if provided, otherwise use extracted
    severity = severity_manual if severity_manual else extracted_severity
    
    # 2. ML Prediction
    ml_result = ml_engine.predict(extracted_symptoms, severity, duration)
    
    if not ml_result:
        return jsonify({"message": "Could not generate diagnosis. Model might not be trained."}), 500
        
    # 3. Hybrid Logic Overrides
    final_result = hybrid_logic.apply_overrides(ml_result, extracted_symptoms, severity)
    
    # 4. Save to History
    user_id = get_jwt_identity()
    new_diagnosis = Diagnosis(
        user_id=int(user_id),
        input_text=input_text,
        extracted_symptoms=", ".join(extracted_symptoms),
        predicted_disease=final_result['prediction'],
        confidence_score=final_result['top_results'][0]['probability'] if final_result['top_results'] else 0,
        explanation=final_result['explanation'],
        recommendations=", ".join(final_result['recommendations'])
    )
    db.session.add(new_diagnosis)
    db.session.commit()
    
    return jsonify({
        "diagnosis": final_result['prediction'],
        "confidence": final_result['top_results'][0]['probability'] if final_result['top_results'] else 0,
        "all_predictions": final_result['top_results'],
        "explanation": final_result['explanation'],
        "recommendations": final_result['recommendations'],
        "extracted_symptoms": extracted_symptoms,
        "critical_warning": final_result.get('critical_warning')
    }), 200

@diagnosis_bp.route('/history', methods=['GET'])
@jwt_required()
def get_history():
    user_id = get_jwt_identity()
    history = Diagnosis.query.filter_by(user_id=int(user_id)).order_by(Diagnosis.created_at.desc()).all()
    
    return jsonify([{
        "id": d.id,
        "disease": d.predicted_disease,
        "date": d.created_at.strftime("%Y-%m-%d %H:%M"),
        "symptoms": d.extracted_symptoms
    } for d in history]), 200
