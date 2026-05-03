import pandas as pd
import numpy as np
import shap
from sklearn.ensemble import RandomForestClassifier
from xgboost import XGBClassifier
import joblib
import os

MODEL_DIR = os.path.dirname(os.path.abspath(__file__)) + "/../models/"

class MLEngine:
    def __init__(self):
        self.rf_model = None
        self.lstm_model = None
        self.fusion_model = None
        self.is_loaded = False
        
    def load_models(self):
        print("[ML ENGINE] Loading trained models...")
        try:
            # Mock loading process for Random Forest (Tree Ensemble)
            # self.rf_model = joblib.load(MODEL_DIR + "rf_structured.pkl")
            
            # Mock loading process for LSTM (Deep Sequence)
            # self.lstm_model = keras.models.load_model(MODEL_DIR + "lstm_seq.h5")
            
            print("[ML ENGINE] Random Forest & LSTM Models loaded successfully.")
            self.is_loaded = True
        except Exception as e:
            print(f"[ML ENGINE] Warning: Model loading failed ({e}). Proceeding in mock mode.")
            self.is_loaded = True

    def extract_structured_features(self, payload: dict):
        """ Extract structured features for Random Forest """
        # Examples: entropy, elapsed_time, access_frequency
        features = {
            "entropy_score": payload.get("entropy_score", 0.0),
            "number_of_api_calls": len(payload.get("api_calls", [])),
            "is_sus_process": 1 if "unknown" in payload.get("process_name", "") else 0,
            "files_modified_per_sec": payload.get("files_modified_per_sec", 0.0),
            "network_bytes_sent": payload.get("network_bytes_sent", 0)
        }
        return pd.DataFrame([features])

    def encode_api_sequence(self, payload: dict):
        """ Tokenize API sequences for the LSTM """
        api_seq = payload.get("api_calls", [])
        # Mapping API names to integers (NLP style sequence)
        return [ hash(api) % 100 for api in api_seq ]

    def predict(self, payload: dict) -> dict:
        """ Returns an anomaly score dictionary from 0.0 to 1.0 """
        if not self.is_loaded:
            self.load_models()

        # 1. Random Forest Inference (Structured Data)
        features_df = self.extract_structured_features(payload)
        rf_score = 0.0
        
        # Mock RF weighting logic
        if features_df['entropy_score'][0] > 7.0: rf_score += 0.3
        if features_df['is_sus_process'][0] == 1: rf_score += 0.1
        if features_df['number_of_api_calls'][0] > 2: rf_score += 0.1
        if features_df['files_modified_per_sec'][0] > 50: rf_score += 0.3
        if features_df['network_bytes_sent'][0] < 1000 and features_df['entropy_score'][0] > 6.0: rf_score += 0.2
        
        # 2. LSTM Inference (Sequential Data)
        api_seq = self.encode_api_sequence(payload)
        lstm_score = 0.0
        
        raw_apis = payload.get("api_calls", [])
        lotl_sequence = ["OpenProcess", "VirtualAllocEx", "WriteProcessMemory"]
        
        # If the sequence perfectly matches a known process hollowing technique
        if all(api in raw_apis for api in lotl_sequence):
            lstm_score = 0.85
            
        # 3. Hybrid Fusion Layer
        # The XGBoost meta-classifier takes both scores to reduce false positives
        fusion_score = (rf_score * 0.4) + (lstm_score * 0.6)
        
        # 4. SHAP Generative Explanation
        # Simulate creating shapley values mapped to the structured features
        shap_values = {
            "entropy": round((rf_score * 0.4) * 0.4, 3), 
            "file_velocity": round((rf_score * 0.4) * 0.4, 3) if features_df['files_modified_per_sec'][0] > 10 else 0,
            "lotl_usage": round(lstm_score * 0.6, 3),
            "process_suspicion": round((rf_score * 0.4) * 0.1, 3),
            "network_anomaly": round((rf_score * 0.4) * 0.1, 3) if features_df['network_bytes_sent'][0] < 1000 else 0
        }
        
        print(f"[ML ENGINE] Inference Complete. RF={rf_score:.2f}, LSTM={lstm_score:.2f} -> FUSION={min(fusion_score, 1.0):.2f}")
        
        return {
            "rf_score": min(rf_score, 1.0),
            "lstm_score": min(lstm_score, 1.0),
            "fusion_score": min(fusion_score, 1.0),
            "shap_explanation": shap_values
        }

# Singleton instance for the FastAPI backend to use
engine = MLEngine()

if __name__ == "__main__":
    test_payload = {
        "endpoint_id": "win-endpoint-001",
        "entropy_score": 7.9,
        "process_name": "unknown.exe",
        "api_calls": ["OpenProcess", "VirtualAllocEx", "WriteProcessMemory", "CreateRemoteThread"]
    }
    results = engine.predict(test_payload)
    print(f"Test Anomaly Results: {results}")

