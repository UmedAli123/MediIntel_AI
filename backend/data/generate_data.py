import pandas as pd
import random
import os

def generate_dataset(output_path):
    diseases = {
        "Flu": ["fever", "cough", "headache", "body pain", "fatigue"],
        "Common Cold": ["cough", "sore throat", "runny nose", "fatigue"],
        "Malaria": ["fever", "headache", "vomiting", "body pain"],
        "Dengue": ["fever", "headache", "body pain", "nausea", "vomiting"],
        "Typhoid": ["fever", "headache", "abdominal pain", "diarrhea", "fatigue"],
        "Migraine": ["headache", "nausea", "sensitivity to light"],
        "Food Poisoning": ["vomiting", "diarrhea", "abdominal pain", "nausea"],
        "Pneumonia": ["fever", "cough", "shortness of breath", "fatigue"],
        "COVID-19": ["fever", "cough", "fatigue", "shortness of breath", "loss of taste"],
        "Heart Attack": ["chest pain", "shortness of breath", "nausea", "fatigue"]
    }
    
    all_symptoms = sorted(list(set([s for symptoms in diseases.values() for s in symptoms])))
    
    data = []
    for disease, symptoms in diseases.items():
        # Generate 100 cases per disease with some variation
        for _ in range(100):
            case = {symptom: 0 for symptom in all_symptoms}
            case["Disease"] = disease
            
            # Add main symptoms (80-100% chance)
            for s in symptoms:
                if random.random() > 0.1:
                    case[s] = 1
            
            # Add random noise symptoms (5% chance)
            for s in all_symptoms:
                if s not in symptoms and random.random() < 0.05:
                    case[s] = 1
                    
            # Add severity and duration (1-3)
            case["Severity"] = random.randint(1, 3)
            case["Duration"] = random.randint(1, 3)
            
            data.append(case)
            
    df = pd.DataFrame(data)
    df.to_csv(output_path, index=False)
    print(f"Dataset generated at {output_path}")

if __name__ == "__main__":
    generate_dataset("backend/data/symptoms_dataset.csv")
