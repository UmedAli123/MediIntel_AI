class HybridLogic:
    @staticmethod
    def apply_overrides(prediction_data, extracted_symptoms, severity):
        """
        Applies expert rules to the ML prediction.
        """
        # Critical Case Override: Chest Pain
        if "chest pain" in extracted_symptoms:
            prediction_data["critical_warning"] = "URGENT: Chest pain detected. Please seek emergency medical attention immediately."
            # If the ML didn't pick Heart Attack, but chest pain is present and severity is high
            if prediction_data["prediction"] != "Heart Attack" and severity == 3:
                prediction_data["prediction"] = "Potential Cardiac Event (Priority Override)"
                prediction_data["confidence_score"] = 0.95
        
        # Difficulty Breathing override
        if "shortness of breath" in extracted_symptoms and severity == 3:
             prediction_data["critical_warning"] = "High severity respiratory distress. Consult a doctor immediately."

        # Add generic recommendations based on disease
        recommendations = {
            "Flu": ["Rest and hydration", "Over-the-counter flu medication", "Avoid contact with others"],
            "Common Cold": ["Warm liquids", "Nasal decongestants", "Rest"],
            "Malaria": ["IMMEDIATE medical consultation required", "Anti-malarial medication as prescribed"],
            "Dengue": ["Monitor platelet count", "Hydration", "Fever management"],
            "Typhoid": ["Antibiotics as prescribed", "Boiled water and clean food", "Rest"],
            "COVID-19": ["Self-isolation", "Monitor oxygen levels", "Follow local health guidelines"],
            "Heart Attack": ["Call emergency services immediately", "Do not drive yourself"]
        }
        
        disease = prediction_data["prediction"]
        prediction_data["recommendations"] = recommendations.get(disease, ["Consult a healthcare professional for a detailed evaluation."])
        
        return prediction_data

hybrid_logic = HybridLogic()
