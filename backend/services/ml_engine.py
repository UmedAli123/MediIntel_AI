import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.naive_bayes import GaussianNB
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score
import joblib
import os

class MLEngine:
    def __init__(self, data_path=None):
        if data_path is None:
            # Try to find it relative to this file
            base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
            self.data_path = os.path.join(base_dir, "data", "symptoms_dataset.csv")
        else:
            self.data_path = data_path
        self.models = {
            "Decision Tree": DecisionTreeClassifier(),
            "Naive Bayes": GaussianNB(),
            "Random Forest": RandomForestClassifier(n_estimators=100)
        }
        self.trained_models = {}
        self.feature_names = []
        self.classes = []

    def train_all(self):
        if not os.path.exists(self.data_path):
            print(f"Data file {self.data_path} not found.")
            return
            
        df = pd.read_csv(self.data_path)
        X = df.drop("Disease", axis=1)
        y = df["Disease"]
        
        self.feature_names = X.columns.tolist()
        self.classes = sorted(y.unique().tolist())
        
        X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
        
        results = {}
        for name, model in self.models.items():
            model.fit(X_train, y_train)
            y_pred = model.predict(X_test)
            acc = accuracy_score(y_test, y_pred)
            self.trained_models[name] = model
            results[name] = acc
            
        return results

    def predict(self, symptoms_list, severity=1, duration=1, model_name="Random Forest"):
        if model_name not in self.trained_models:
            model_name = list(self.trained_models.keys())[0] if self.trained_models else None
            if not model_name: return None
            
        model = self.trained_models[model_name]
        
        # Prepare feature vector
        vector = []
        for feature in self.feature_names:
            if feature == "Severity":
                vector.append(severity)
            elif feature == "Duration":
                vector.append(duration)
            else:
                vector.append(1 if feature in symptoms_list else 0)
                
        vector = np.array([vector])
        
        # Get prediction and probabilities
        prediction = model.predict(vector)[0]
        
        if hasattr(model, "predict_proba"):
            probabilities = model.predict_proba(vector)[0]
            prob_dict = dict(zip(model.classes_, probabilities))
            # Sort by probability
            top_predictions = sorted(prob_dict.items(), key=lambda x: x[1], reverse=True)[:3]
        else:
            top_predictions = [(prediction, 1.0)]
            
        # Explainable AI: Feature Importance for this prediction
        explanation = self.explain(vector, model_name)
        
        return {
            "prediction": prediction,
            "top_results": [{"disease": d, "probability": float(p)} for d, p in top_predictions],
            "explanation": explanation
        }

    def explain(self, vector, model_name):
        model = self.trained_models[model_name]
        if model_name == "Naive Bayes":
            return "Naive Bayes provides probabilistic reasoning based on symptom frequency."
            
        # For Tree-based models, use feature importance
        importances = model.feature_importances_
        # Find which active features (value > 0) contribute most
        active_indices = np.where(vector[0] > 0)[0]
        
        explanations = []
        for idx in active_indices:
            feature = self.feature_names[idx]
            importance = importances[idx]
            if importance > 0.05:
                explanations.append(f"{feature} was a highly influential symptom.")
            elif importance > 0.01:
                explanations.append(f"{feature} contributed to the diagnosis.")
                
        return " ".join(explanations) if explanations else "Generic diagnostic patterns were identified."

# Singleton instance
ml_engine = MLEngine()
