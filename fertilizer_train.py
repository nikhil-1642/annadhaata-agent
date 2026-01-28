import os
import pandas as pd
import pickle
from sklearn.preprocessing import OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.ensemble import RandomForestRegressor

# -------------------- Load Dataset --------------------
df = pd.read_csv("f1.csv", usecols=range(15))  # Adjust file path
print(f"✅ Rows loaded: {len(df)}")

# -------------------- Target --------------------
y = df["application_rate_kg_per_acre"]

# -------------------- Features --------------------
X = df.drop(columns=["application_rate_kg_per_acre", "fertilizer_type", "npk_ratio"])

categorical_cols = ["crop_type", "soil_type", "growth_stage", "season", "region"]
numerical_cols = ["soil_ph", "nitrogen_level", "phosphorus_level", "potassium_level",
                  "temperature", "humidity", "rainfall"]

# -------------------- Preprocessing --------------------
preprocessor = ColumnTransformer(
    transformers=[
        ("cat", OneHotEncoder(handle_unknown="ignore"), categorical_cols),
        ("num", "passthrough", numerical_cols)
    ]
)

# -------------------- Model --------------------
model = RandomForestRegressor(n_estimators=200, random_state=42)

pipeline = Pipeline([
    ("preprocessor", preprocessor),
    ("model", model)
])

# -------------------- Train --------------------
pipeline.fit(X, y)

# -------------------- Save Model --------------------
os.makedirs("models", exist_ok=True)
with open("models/fertilizer_model.pkl", "wb") as f:
    pickle.dump(pipeline, f)

print("✅ Model trained and saved successfully.")
