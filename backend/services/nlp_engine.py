import spacy
from spacy.matcher import PhraseMatcher

class NLPEngine:
    def __init__(self):
        self.nlp = spacy.load("en_core_web_sm")
        self.matcher = PhraseMatcher(self.nlp.vocab, attr="LOWER")
        
        # Initial dictionary - in a real app, this would come from the database
        self.symptom_map = {
            "fever": ["temperature", "feverish", "high temp", "hot body"],
            "headache": ["head pain", "migraine", "throbbing head"],
            "cough": ["coughing", "dry cough", "productive cough"],
            "chest pain": ["pain in chest", "heart pain", "chest pressure"],
            "shortness of breath": ["difficulty breathing", "breathless", "dyspnea"],
            "sore throat": ["throat pain", "scratchy throat"],
            "fatigue": ["tiredness", "exhaustion", "weakness", "lethargy"],
            "nausea": ["feeling sick", "queasy"],
            "vomiting": ["threw up", "puking"],
            "diarrhea": ["loose motions", "runny stool"],
            "body pain": ["muscle ache", "body ache", "joint pain"]
        }
        
        # Build matcher patterns
        for standard_name, synonyms in self.symptom_map.items():
            patterns = [self.nlp.make_doc(syn) for syn in synonyms]
            patterns.append(self.nlp.make_doc(standard_name))
            self.matcher.add(standard_name, patterns)

    def extract_symptoms(self, text):
        doc = self.nlp(text.lower())
        matches = self.matcher(doc)
        
        extracted = set()
        for match_id, start, end in matches:
            standard_name = self.nlp.vocab.strings[match_id]
            extracted.add(standard_name)
            
        # Also extract severity indicators
        severity = 1 # Default: Low
        if any(word in text.lower() for word in ["severe", "extremely", "high", "worst"]):
            severity = 3
        elif any(word in text.lower() for word in ["moderate", "medium", "noticeable"]):
            severity = 2
            
        return list(extracted), severity

# Singleton instance
nlp_engine = NLPEngine()
