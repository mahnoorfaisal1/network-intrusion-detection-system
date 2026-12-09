
from pathlib import Path

import joblib
import numpy as np

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field


# =====================================================
# NEXUS NIDS - BACKEND
# =====================================================

ROOT = Path(__file__).resolve().parent
MODEL_DIR = ROOT / "models"

app = FastAPI(
    title="NEXUS NIDS API",
    description="Network Intrusion Detection System",
    version="1.0.0"
)


# =====================================================
# CORS
# =====================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


# =====================================================
# LOAD MODELS
# =====================================================

try:
    binary_model = joblib.load(
        MODEL_DIR / "random_forest_binary.pkl"
    )

    multiclass_model = joblib.load(
        MODEL_DIR / "decision_tree_multiclass_tuned.pkl"
    )

    categorical_encoder = joblib.load(
        MODEL_DIR / "categorical_encoder.pkl"
    )

    label_encoder = joblib.load(
        MODEL_DIR / "multiclass_label_encoder.pkl"
    )

    numerical_scaler = joblib.load(
        MODEL_DIR / "numerical_scaler.pkl"
    )

    print("All NEXUS NIDS models loaded successfully.")

except Exception as e:
    print(f"MODEL LOADING ERROR: {e}")
    raise


# =====================================================
# INPUT SCHEMA
# =====================================================

class PredictionInput(BaseModel):
    features: list[float] = Field(
        ...,
        description="Preprocessed network traffic features"
    )


# =====================================================
# HOME
# =====================================================

@app.get("/")
def home():
    return {
        "project": "NEXUS NIDS",
        "status": "running",
        "message": "Backend is operational"
    }


# =====================================================
# HEALTH
# =====================================================

@app.get("/health")
def health():
    return {
        "status": "online",
        "binary_model": "loaded",
        "multiclass_model": "loaded"
    }


# =====================================================
# MODEL INFORMATION
# =====================================================

@app.get("/model-info")
def model_info():
    return {
        "binary_model": "Random Forest",
        "multiclass_model": "Tuned Decision Tree",
        "binary_features": int(binary_model.n_features_in_),
        "multiclass_features": int(multiclass_model.n_features_in_)
    }


# =====================================================
# PREDICTION
# =====================================================

@app.post("/predict")
def predict(data: PredictionInput):

    try:
        X = np.asarray(
            data.features,
            dtype=float
        ).reshape(1, -1)

        if not np.isfinite(X).all():
            raise HTTPException(
                status_code=400,
                detail="Invalid feature values"
            )

        if X.shape[1] != binary_model.n_features_in_:
            raise HTTPException(
                status_code=400,
                detail={
                    "expected": int(binary_model.n_features_in_),
                    "received": int(X.shape[1])
                }
            )

        if X.shape[1] != multiclass_model.n_features_in_:
            raise HTTPException(
                status_code=400,
                detail="Multiclass feature count mismatch"
            )

        # Binary prediction
        binary_prediction = int(
            binary_model.predict(X)[0]
        )

        binary_probabilities = binary_model.predict_proba(X)[0]

        binary_classes = list(binary_model.classes_)
        attack_index = binary_classes.index(1)

        attack_probability = float(
            binary_probabilities[attack_index]
        )

        classification = (
            "Attack" if binary_prediction == 1 else "Normal"
        )

        # Multiclass prediction
        if binary_prediction == 1:

            # Model already returns the attack category as text
            multiclass_prediction = multiclass_model.predict(X)[0]

            attack_category = str(multiclass_prediction)

            multiclass_confidence = float(
                np.max(multiclass_model.predict_proba(X)[0])
            )

        else:
            attack_category = "Normal"
            multiclass_confidence = None

        return {
            "status": "success",
            "prediction": {
                "binary_label": binary_prediction,
                "classification": classification,
                "attack_probability": round(attack_probability, 4),
                "binary_confidence": round(
                    float(np.max(binary_probabilities)), 4
                ),
                "attack_category": attack_category,
                "multiclass_confidence": (
                    round(multiclass_confidence, 4)
                    if multiclass_confidence is not None
                    else None
                )
            }
        }

    except HTTPException:
        raise

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )
