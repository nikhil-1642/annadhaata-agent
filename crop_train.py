# crop_train.py
# -------------------------------------------------
# Training Multiple Crop Recommendation Models
# -------------------------------------------------

import os
import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import accuracy_score

from sklearn.ensemble import RandomForestClassifier
from sklearn.tree import DecisionTreeClassifier
from sklearn.naive_bayes import GaussianNB

# ------------------- Paths -------------------
DATA_PATH = "crop_recommendation.csv"
MODEL_DIR = "models"
os.makedirs(MODEL_DIR, exist_ok=True)

# ------------------- Load Dataset -------------------
print("Loading dataset...")
data = pd.read_csv(DATA_PATH)

# ------------------- Clean Data -------------------
if data.isnull().sum().any():
    print("Cleaning missing values...")
    data.dropna(inplace=True)

# ------------------- Explicit Feature Columns -------------------
FEATURE_COLUMNS = [
    "Temperature",
    "Humidity",
    "Rainfall",
    "PH",
    "Nitrogen",
    "Phosphorous",
    "Potassium",
    "Carbon",
    "Soil"
]

TARGET_COLUMN = "Crop"

X = data[FEATURE_COLUMNS]
y = data[TARGET_COLUMN]

# ------------------- Encode Soil -------------------
soil_encoder = LabelEncoder()
X["Soil"] = soil_encoder.fit_transform(X["Soil"])
joblib.dump(soil_encoder, f"{MODEL_DIR}/Soil_encoder.pkl")

# ------------------- Encode Target -------------------
crop_encoder = LabelEncoder()
y_encoded = crop_encoder.fit_transform(y)
joblib.dump(crop_encoder, f"{MODEL_DIR}/crop_label_encoder.pkl")

# ------------------- Train/Test Split -------------------
X_train, X_test, y_train, y_test = train_test_split(
    X, y_encoded, test_size=0.2, random_state=42
)

# ------------------- Models -------------------
models = {
    "crop_random_forest": RandomForestClassifier(n_estimators=100, random_state=42),
    "crop_decision_tree": DecisionTreeClassifier(random_state=42),
    "crop_naive_bayes": GaussianNB()
}

# ------------------- Train & Save -------------------
print("\nTraining models...\n")

for model_name, model in models.items():
    print(f"Training {model_name}...")
    model.fit(X_train, y_train)

    y_pred = model.predict(X_test)
    acc = accuracy_score(y_test, y_pred)
    print(f"{model_name} Accuracy: {acc * 100:.2f}%")

    model_path = f"{MODEL_DIR}/{model_name}.pkl"
    joblib.dump(model, model_path)
    print(f"Saved → {model_path}\n")

print("✅ All crop models trained and saved successfully!")
