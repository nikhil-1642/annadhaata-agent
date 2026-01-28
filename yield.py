# Import libraries
import pandas as pd
import os
from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import LabelEncoder
import joblib  # for saving the model

# ------------------ Step 1: Load the dataset ------------------
df = pd.read_csv('crop_yield.csv')  # Make sure this file is in the same folder

# ------------------ Step 2: Clean the dataset in place ------------------
# Strip leading/trailing spaces from string columns
for col in ['Crop', 'Season', 'State']:
    df[col] = df[col].str.strip()

# ------------------ Step 3: Encode categorical variables ------------------
le_crop = LabelEncoder()
le_season = LabelEncoder()
le_state = LabelEncoder()

df['Crop'] = le_crop.fit_transform(df['Crop'])
df['Season'] = le_season.fit_transform(df['Season'])
df['State'] = le_state.fit_transform(df['State'])

# ------------------ Step 4: Select features and target ------------------
X = df[['Crop','Crop_Year','Season','State','Area','Annual_Rainfall','Fertilizer','Pesticide']]
y = df['Yield']

# ------------------ Step 5: Train Random Forest Regressor ------------------
model = RandomForestRegressor(n_estimators=100, random_state=42)
model.fit(X, y)

# ------------------ Step 6: Save the model and encoders ------------------
if not os.path.exists('models'):
    os.makedirs('models')

# Save the trained model
model_path = os.path.join('models', 'crop_yield_model.pkl')
joblib.dump(model, model_path)

# Save label encoders
joblib.dump(le_crop, os.path.join('models', 'crop_label_encoder.pkl'))
joblib.dump(le_season, os.path.join('models', 'season_label_encoder.pkl'))
joblib.dump(le_state, os.path.join('models', 'state_label_encoder.pkl'))

print(f"Model trained and saved successfully at {model_path}")
print("Label encoders saved successfully in 'models' folder")
