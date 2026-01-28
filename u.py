import pandas as pd
import numpy as np

# Load original CSV
df = pd.read_csv("crop_recommendation.csv")

rows = []

for column in df.columns:
    col_data = df[column].dropna()

    # Check if column is numeric
    if np.issubdtype(col_data.dtype, np.number):
        rows.append({
            "Feature": column,
            "Unique_Value": f"{col_data.min()} - {col_data.max()}"
        })
    else:
        unique_vals = col_data.unique()
        for val in unique_vals:
            rows.append({
                "Feature": column,
                "Unique_Value": val
            })

# Create DataFrame
unique_df = pd.DataFrame(rows)

# Save to new CSV
unique_df.to_csv("unique_features.csv", index=False)

print("✅ Unique features saved to unique_features.csv")
