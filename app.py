
from pathlib import Path

import joblib
import numpy as np
import pandas as pd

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
# PROCESSED FEATURE ORDER
# =====================================================

PROCESSED_COLUMNS = pd.read_csv(
    ROOT / "data" / "X_train_processed.csv",
    nrows=0
).columns.tolist()


# =====================================================
# INPUT SCHEMAS
# =====================================================

class PredictionInput(BaseModel):
    records: list[list[float]] = Field(
        ...,
        description="Multiple preprocessed network traffic records"
    )


class ManualPredictionInput(BaseModel):
    record: dict[str, str | float] = Field(
        ...,
        description="One raw network traffic record"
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
# MANUAL INPUT OPTIONS
# =====================================================

@app.get("/manual-options")
def manual_options():
    return {
        "categorical": {
            column: [
                str(value)
                for value in categories
            ]
            for column, categories in zip(
                categorical_encoder.feature_names_in_,
                categorical_encoder.categories_
            )
        },
        "binary": [
            "is_ftp_login",
            "is_sm_ips_ports"
        ]
    }


# =====================================================
# MANUAL INPUT PREPROCESSING
# =====================================================

@app.post("/predict-manual")
def predict_manual(data: ManualPredictionInput):

    try:
        record = data.record

        categorical_columns = list(
            categorical_encoder.feature_names_in_
        )

        numerical_columns = list(
            numerical_scaler.feature_names_in_
        )

        binary_columns = [
            "is_ftp_login",
            "is_sm_ips_ports"
        ]

        expected_columns = (
            categorical_columns
            + numerical_columns
            + binary_columns
        )

        missing = set(expected_columns) - set(record.keys())
        extra = set(record.keys()) - set(expected_columns)

        if missing or extra:
            raise HTTPException(
                status_code=400,
                detail={
                    "missing_fields": sorted(missing),
                    "unexpected_fields": sorted(extra)
                }
            )

        raw = pd.DataFrame([record])

        # Convert numerical inputs
        raw[numerical_columns] = raw[
            numerical_columns
        ].apply(pd.to_numeric, errors="raise")

        # Apply original binary preprocessing
        raw["is_ftp_login"] = (
            pd.to_numeric(raw["is_ftp_login"]) > 0
        ).astype(int)

        raw["is_sm_ips_ports"] = pd.to_numeric(
            raw["is_sm_ips_ports"],
            errors="raise"
        )

        # Validate binary values
        if not raw[binary_columns].isin([0, 1]).all().all():
            raise HTTPException(
                status_code=400,
                detail="Binary fields must contain 0 or 1."
            )

        # Validate numerical values
        if not np.isfinite(
            raw[numerical_columns].to_numpy(dtype=float)
        ).all():
            raise HTTPException(
                status_code=400,
                detail="Numerical fields must contain finite values."
            )

        # Scale numerical features
        scaled = numerical_scaler.transform(
            raw[numerical_columns]
        )

        scaled_df = pd.DataFrame(
            scaled,
            columns=numerical_columns
        )

        # Encode categorical features
        encoded = categorical_encoder.transform(
            raw[categorical_columns]
        )

        encoded_df = pd.DataFrame(
            encoded,
            columns=categorical_encoder.get_feature_names_out()
        )

        # Combine processed features
        processed = pd.concat(
            [
                scaled_df,
                raw[binary_columns].reset_index(drop=True),
                encoded_df
            ],
            axis=1
        )

        # Match exact training feature order
        processed = processed.reindex(
            columns=PROCESSED_COLUMNS
        )

        X = processed.to_numpy(dtype=float)

        # Use existing prediction pipeline
        return predict(
            PredictionInput(records=X.tolist())
        )

    except HTTPException:
        raise

    except Exception as e:
        raise HTTPException(
            status_code=400,
            detail=str(e)
        )


# =====================================================
# CSV / PREPROCESSED DATA PREDICTION
# =====================================================

@app.post("/predict")
def predict(data: PredictionInput):

    try:
        X = np.asarray(data.records, dtype=float)

        if X.ndim != 2 or X.shape[0] == 0:
            raise HTTPException(
                status_code=400,
                detail="No valid network records provided."
            )

        if not np.isfinite(X).all():
            raise HTTPException(
                status_code=400,
                detail="Invalid feature values."
            )

        if X.shape[1] != binary_model.n_features_in_:
            raise HTTPException(
                status_code=400,
                detail={
                    "expected_features": int(binary_model.n_features_in_),
                    "received_features": int(X.shape[1])
                }
            )

        if X.shape[1] != multiclass_model.n_features_in_:
            raise HTTPException(
                status_code=400,
                detail="Multiclass feature count mismatch."
            )

        # Binary predictions for all records
        binary_predictions = binary_model.predict(X)
        binary_probabilities = binary_model.predict_proba(X)

        binary_classes = list(binary_model.classes_)
        attack_index = binary_classes.index(1)

        # Multiclass predictions only for detected attacks
        results = []

        attack_indices = np.where(binary_predictions == 1)[0]

        multiclass_predictions = {}
        multiclass_probabilities = {}

        if len(attack_indices) > 0:
            attack_records = X[attack_indices]

            predictions = multiclass_model.predict(attack_records)
            probabilities = multiclass_model.predict_proba(
                attack_records
            )

            for i, index in enumerate(attack_indices):
                multiclass_predictions[index] = str(predictions[i])

                multiclass_probabilities[index] = float(
                    np.max(probabilities[i])
                )

        for i in range(len(X)):
            binary_prediction = int(binary_predictions[i])
            probabilities = binary_probabilities[i]

            attack_probability = float(
                probabilities[attack_index]
            )

            if binary_prediction == 1:
                attack_category = multiclass_predictions[i]
                multiclass_confidence = multiclass_probabilities[i]
            else:
                attack_category = "Normal"
                multiclass_confidence = None

            results.append({
                "record": i + 1,
                "binary_label": binary_prediction,
                "classification": (
                    "Attack" if binary_prediction == 1 else "Normal"
                ),
                "attack_probability": round(attack_probability, 4),
                "binary_confidence": round(
                    float(np.max(probabilities)), 4
                ),
                "attack_category": attack_category,
                "multiclass_confidence": (
                    round(multiclass_confidence, 4)
                    if multiclass_confidence is not None
                    else None
                )
            })

        attack_count = int(np.sum(binary_predictions == 1))
        normal_count = int(np.sum(binary_predictions == 0))

        category_counts = {}

        for result in results:
            if result["classification"] == "Attack":
                category = result["attack_category"]

                category_counts[category] = (
                    category_counts.get(category, 0) + 1
                )

        return {
            "status": "success",
            "total_records": len(X),
            "attack_count": attack_count,
            "normal_count": normal_count,
            "attack_percentage": round(
                attack_count / len(X) * 100, 2
            ),
            "normal_percentage": round(
                normal_count / len(X) * 100, 2
            ),
            "category_counts": category_counts,
            "predictions": results
        }

    except HTTPException:
        raise

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )
