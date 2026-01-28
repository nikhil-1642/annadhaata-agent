from flask import Flask, request, jsonify, session
from flask_cors import CORS
from functools import wraps
import mysql.connector
from mysql.connector import Error
from werkzeug.security import generate_password_hash, check_password_hash
import joblib
import numpy as np
import os
import pandas as pd
import requests
import google.generativeai as genai
from deep_translator import GoogleTranslator 
from datetime import datetime
import json
import base64
# ------------------- Flask App Setup -------------------
app = Flask(__name__)
app.secret_key = "nikhil@16421"
CORS(app, supports_credentials=True)

# ------------------- Login Required Decorator -------------------
def login_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        if "user_id" not in session:
            return jsonify({"success": False, "message": "Not logged in"}), 401
        return f(*args, **kwargs)
    return decorated

# ------------------- Database Connection -------------------
def get_db_connection():
    try:
        return mysql.connector.connect(
            host="localhost",
            user="root",
            password="root",
            database="nikhil1",
            auth_plugin="mysql_native_password"
        )
    except Error as e:
        print("DB Connection Error:", e)
        return None

# ------------------- Password Helpers -------------------
def hash_password(password):
    return generate_password_hash(password)

def verify_password(stored_hash, password):
    return check_password_hash(stored_hash, password)

# ------------------- AUTH ROUTES -------------------

@app.route("/register", methods=["POST"])
def register():
    data = request.get_json()

    name = data.get("name")
    email = data.get("email")
    password = data.get("password")
    address = data.get("address")
    village = data.get("village")
    mobile_number = data.get("mobile_number")
    district = data.get("district")
    state = data.get("state")
    created_at = datetime.now()

    # basic validation
    if not all([name, email, password, address, village, mobile_number, district, state]):
        return jsonify({"success": False, "message": "All fields are required"}), 400

    conn = get_db_connection()
    if not conn:
        return jsonify({"success": False, "message": "Database error"}), 500

    cursor = conn.cursor(dictionary=True)

    # check existing email
    cursor.execute("SELECT id FROM users WHERE email = %s", (email,))
    if cursor.fetchone():
        cursor.close()
        conn.close()
        return jsonify({"success": False, "message": "Email already exists"}), 409

    hashed_pw = hash_password(password)

    cursor.execute(
        """
        INSERT INTO users 
        (name, email, password, address, village, mobile_number, district, state, created_at)
        VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)
        """,
        (
            name,
            email,
            hashed_pw,
            address,
            village,
            mobile_number,
            district,
            state,
            created_at
        )
    )

    conn.commit()
    cursor.close()
    conn.close()

    return jsonify({"success": True, "message": "Registration successful"}), 201
@app.route("/get_irrigation_summary", methods=["GET"])
def get_irrigation_summary():
    user_id = session.get("user_id", 1)  # Example default for testing
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    query = """
        SELECT id, land_id, irrigation_types, water_availability, bore_status, land_image, crop_type
        FROM irrigation_details
        WHERE user_id=%s
        ORDER BY created_at DESC
    """
    cursor.execute(query, (user_id,))
    rows = cursor.fetchall()
    for row in rows:
        if row["irrigation_types"]:
            row["irrigation_types"] = json.loads(row["irrigation_types"])
    cursor.close()
    conn.close()
    return jsonify({"success": True, "data": rows})

@app.route("/login", methods=["POST"])
def login():
    try:
        data = request.get_json()
        email = data.get("email")
        password = data.get("password")

        # Basic validation
        if not email or not password:
            return jsonify({"success": False, "message": "Email and password are required"}), 400

        # Connect to DB
        conn = get_db_connection()
        if not conn:
            return jsonify({"success": False, "message": "Database connection error"}), 500

        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT * FROM users WHERE email = %s", (email,))
        user = cursor.fetchone()
        cursor.close()
        conn.close()

        # Verify user and password
        if user and verify_password(user["password"], password):
            session["user_id"] = user["id"]  # Store user ID in session
            return jsonify({"success": True, "message": "Login successful"}), 200
        else:
            return jsonify({"success": False, "message": "Invalid email or password"}), 401

    except Exception as e:
        return jsonify({"success": False, "message": f"Server error: {str(e)}"}), 500

@app.route("/add_irrigation", methods=["POST"])
@login_required
def add_irrigation():
    data = request.get_json()
    user_id = session["user_id"]

    conn = get_db_connection()
    cursor = conn.cursor()

    sql = """
    INSERT INTO irrigation_details (
        user_id, land_id, crop_type, bore_status,
        irrigation_types, water_sources, machinery_available,
        last_irrigation_date, water_availability, irrigation_frequency,
        land_image, crop_image, irrigation_setup_image
    )
    VALUES (%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s)
    """

    cursor.execute(sql, (
        user_id,
        data["land_id"],
        data.get("crop_type"),
        data.get("bore_status", "Inactive"),  # ✅ ENUM SAFE
        json.dumps(data.get("irrigation_types", [])),
        json.dumps(data.get("water_sources", [])),
        json.dumps(data.get("machinery_available", [])),
        data.get("last_irrigation_date"),
        data.get("water_availability"),
        data.get("irrigation_frequency"),
        data.get("land_image"),
        data.get("crop_image"),
        data.get("irrigation_setup_image")
    ))

    conn.commit()
    cursor.close()
    conn.close()

    return jsonify({"success": True})


@app.route("/update_profile", methods=["PUT"])
@login_required
def update_profile():
    user_id = session.get("user_id")
    data = request.get_json()
    print("Received data:", data)  # <--- add this
    fields = ["name", "mobile_number", "address", "village", "district", "state"]
    update_data = {field: data[field] for field in fields if field in data}
    print("Update data:", update_data)  # <--- add this

    if not update_data:
        return jsonify({"success": False, "message": "No data to update"}), 400

    conn = get_db_connection()
    cursor = conn.cursor()
    set_clause = ", ".join([f"{k}=%s" for k in update_data.keys()])
    values = list(update_data.values())
    values.append(user_id)

    cursor.execute(f"UPDATE users SET {set_clause} WHERE id=%s", values)
    conn.commit()
    cursor.close()
    conn.close()

    return jsonify({"success": True, "message": "Profile updated successfully"})



@app.route("/profile", methods=["GET"])
def get_profile():
    user_id = session.get("user_id")
    if not user_id:
        return jsonify({"success": False, "message": "Unauthorized"}), 401

    conn = get_db_connection()
    if not conn:
        return jsonify({"success": False, "message": "Database error"}), 500

    cursor = conn.cursor(dictionary=True)
    cursor.execute("""
        SELECT name, email, address, village, mobile_number, district, state, created_at
        FROM users
        WHERE id = %s
    """, (user_id,))
    user = cursor.fetchone()
    cursor.close()
    conn.close()

    if not user:
        return jsonify({"success": False, "message": "User not found"}), 404

    return jsonify({"success": True, "user": user})

@app.route("/logout", methods=["POST"])
def logout():
    session.pop("user_id", None)
    return jsonify({"success": True})


# ------------------- MODEL LOADING -------------------
MODEL_DIR = "models"

CROP_MODELS = {}
try:
    CROP_MODELS["random_forest"] = joblib.load(os.path.join(MODEL_DIR, "crop_random_forest.pkl"))
    CROP_MODELS["decision_tree"] = joblib.load(os.path.join(MODEL_DIR, "crop_decision_tree.pkl"))
    CROP_MODELS["naive_bayes"] = joblib.load(os.path.join(MODEL_DIR, "crop_naive_bayes.pkl"))

    CROP_LABEL_ENCODER = joblib.load(os.path.join(MODEL_DIR, "crop_label_encoder.pkl"))
    SOIL_ENCODER = joblib.load(os.path.join(MODEL_DIR, "Soil_encoder.pkl"))

    print("✅ Crop models loaded")

except Exception as e:
    print("❌ Crop model loading error:", e)

# Fertilizer model
FERTILIZER_MODEL = joblib.load(os.path.join(MODEL_DIR, "fertilizer_model.pkl"))

# Yield model
YIELD_MODEL_PATH = os.path.join(MODEL_DIR, "crop_yield_model.pkl")
YIELD_MODEL = joblib.load(YIELD_MODEL_PATH) if os.path.exists(YIELD_MODEL_PATH) else None

CROP_LE = joblib.load(os.path.join(MODEL_DIR, "crop_label_encoder.pkl"))
SEASON_LE = joblib.load(os.path.join(MODEL_DIR, "season_label_encoder.pkl"))
STATE_LE = joblib.load(os.path.join(MODEL_DIR, "state_label_encoder.pkl"))

# ------------------- Fertilizer Guidance Rules -------------------
def fertilizer_guidance(N, P, K, growth_stage, season):
    fertilizers = {}
    messages = []

    if N < 50:
        fertilizers["Urea"] = round((50 - N) * 1.1, 1)
        messages.append("Nitrogen is low")

    if P < 40:
        fertilizers["DAP"] = round((40 - P) * 1.2, 1)
        messages.append("Phosphorus is low")

    if K < 40:
        fertilizers["MOP"] = round((40 - K) * 1.0, 1)
        messages.append("Potassium is low")

    if not fertilizers:
        return {
            "recommended_fertilizer": "No chemical fertilizer required",
            "fertilizer_breakup": {},
            "application_method": "Use organic manure or compost",
            "application_timing": "Not required",
            "split_application": "Not required",
            "safety_precautions": ["Avoid unnecessary fertilizer use"],
            "farmer_tip": "Soil nutrients are sufficient."
        }

    return {
        "recommended_fertilizer": " + ".join(fertilizers.keys()),
        "fertilizer_breakup": fertilizers,
        "application_method": "Apply evenly and mix with soil",
        "application_timing": f"Apply during {growth_stage} stage",
        "split_application": "Apply in 2 split doses if urea is used",
        "safety_precautions": [
            "Avoid application before rainfall",
            "Wear gloves",
            "Store in dry place"
        ],
        "farmer_tip": f"{', '.join(messages)} during {season} season."
    }

# ------------------- Crop Recommendation -------------------
@app.route("/crop_recommendation", methods=["POST"])
@login_required
def crop_recommendation():
    try:
        data = request.get_json()
        model_name = data.get("model", "random_forest")

        if model_name not in CROP_MODELS:
            return jsonify({"success": False, "message": "Invalid model"}), 400

        required_fields = [
            "Temperature", "Humidity", "Rainfall", "PH",
            "Nitrogen", "Phosphorous", "Potassium", "Carbon", "Soil"
        ]

        for field in required_fields:
            if field not in data:
                return jsonify({"success": False, "message": f"Missing field: {field}"}), 400

        soil_encoded = SOIL_ENCODER.transform([data["Soil"]])[0]

        input_df = pd.DataFrame([{
            "Temperature": float(data["Temperature"]),
            "Humidity": float(data["Humidity"]),
            "Rainfall": float(data["Rainfall"]),
            "PH": float(data["PH"]),
            "Nitrogen": float(data["Nitrogen"]),
            "Phosphorous": float(data["Phosphorous"]),
            "Potassium": float(data["Potassium"]),
            "Carbon": float(data["Carbon"]),
            "Soil": soil_encoded
        }])

        model = CROP_MODELS[model_name]
        pred = model.predict(input_df)[0]
        proba = model.predict_proba(input_df)

        crop_name = CROP_LABEL_ENCODER.inverse_transform([pred])[0]
        confidence = float(np.max(proba))

        return jsonify({
            "success": True,
            "recommended_crop": crop_name,
            "confidence": round(confidence, 2),
            "model_used": model_name
        })

    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

# ------------------- Fertilizer Recommendation -------------------
@app.route("/fertilizer_recommendation", methods=["POST"])
@login_required
def fertilizer_recommendation():
    try:
        data = request.get_json()

        # ---------- 1. Validate required fields ----------
        required_fields = [
            "crop", "soil_type", "growth_stage", "season", "region",
            "soil_ph", "nitrogen_level", "phosphorus_level",
            "potassium_level", "temperature", "humidity", "rainfall"
        ]

        for field in required_fields:
            if field not in data:
                return jsonify({
                    "success": False,
                    "message": f"Missing field: {field}"
                }), 400

        # ---------- 2. Create DataFrame for model ----------
        df = pd.DataFrame([{
            "crop_type": data["crop"],
            "soil_type": data["soil_type"],
            "growth_stage": data["growth_stage"],
            "season": data["season"],
            "region": data["region"],
            "soil_ph": float(data["soil_ph"]),
            "nitrogen_level": float(data["nitrogen_level"]),
            "phosphorus_level": float(data["phosphorus_level"]),
            "potassium_level": float(data["potassium_level"]),
            "temperature": float(data["temperature"]),
            "humidity": float(data["humidity"]),
            "rainfall": float(data["rainfall"])
        }])

        # ---------- 3. Ensure correct column order ----------
        df = df[[
            "crop_type",
            "soil_type",
            "growth_stage",
            "season",
            "region",
            "soil_ph",
            "nitrogen_level",
            "phosphorus_level",
            "potassium_level",
            "temperature",
            "humidity",
            "rainfall"
        ]]

        # ---------- 4. Model prediction ----------
        predicted_rate = float(FERTILIZER_MODEL.predict(df)[0])

        # ---------- 5. Rule-based fertilizer guidance ----------
        guidance = fertilizer_guidance(
            N=float(data["nitrogen_level"]),
            P=float(data["phosphorus_level"]),
            K=float(data["potassium_level"]),
            growth_stage=data["growth_stage"],
            season=data["season"]
        )

        # ---------- 6. Response ----------
        return jsonify({
            "success": True,
            "recommended_fertilizer": guidance["recommended_fertilizer"],
            "fertilizer_breakup": guidance["fertilizer_breakup"],
            "recommended_quantity": f"{round(predicted_rate, 1)} kg/acre",
            "application_timing": guidance["application_timing"],
            "application_method": guidance["application_method"],
            "farmer_tip": guidance["farmer_tip"]
        })

    except Exception as e:
        return jsonify({
            "success": False,
            "message": str(e)
        }), 500


@app.route("/yield_prediction", methods=["POST"])
@login_required
def yield_prediction():
    try:
        if not YIELD_MODEL:
            return jsonify({"success": False, "message": "Yield model not available"}), 500

        data = request.get_json()

        # ---- SAFETY CHECKS ----
        if data["Crop"] not in CROP_LE.classes_:
            return jsonify({"success": False, "error": "Invalid Crop"}), 400

        if data["Season"] not in SEASON_LE.classes_:
            return jsonify({"success": False, "error": "Invalid Season"}), 400

        if data["State"] not in STATE_LE.classes_:
            return jsonify({"success": False, "error": "Invalid State"}), 400

        crop = CROP_LE.transform([data["Crop"]])[0]
        season = SEASON_LE.transform([data["Season"]])[0]
        state = STATE_LE.transform([data["State"]])[0]

        input_df = pd.DataFrame([{
            "Crop": crop,
            "Crop_Year": int(data["Crop_Year"]),
            "Season": season,
            "State": state,
            "Area": float(data["Area"]),
            "Annual_Rainfall": float(data["Annual_Rainfall"]),
            "Fertilizer": float(data["Fertilizer"]),
            "Pesticide": float(data["Pesticide"])
        }])

        predicted_yield = float(YIELD_MODEL.predict(input_df)[0])

        return jsonify({
            "success": True,
            "predicted_yield": round(predicted_yield, 2)
        })

    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500


API_KEY = "579b464db66ec23bdd0000016d4649d5b923412861068b7c0322e474"
BASE_URL = "https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070"


# ----------------- TRANSLATE ENDPOINT -----------------
@app.route("/translate", methods=["POST"])
def translate_text():
    data = request.json
    text = data.get("text")
    dest = data.get("dest", "en")

    if not text:
        return jsonify({"error": "No text provided"}), 400

    try:
        translated_text = GoogleTranslator(source='auto', target=dest).translate(text)
        return jsonify({"translated_text": translated_text})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# ----------------- TOP CROPS -----------------
@app.route("/api/top-crops", methods=["GET"])
def get_top_crops():
    params = {"api-key": API_KEY, "format": "json", "limit": 20}
    response = requests.get(BASE_URL, params=params)
    data = response.json()

    crops = []
    crop_names = set()
    for r in data.get("records", []):
        crop_names.add(r["commodity"])
        crops.append({
            "crop": r["commodity"],
            "market": r["market"],
            "state": r["state"],
            "date": r["arrival_date"],
            "modal_price": int(r["modal_price"])
        })

    return jsonify({"data": crops, "cropList": sorted(list(crop_names))})

# ----------------- FILTER CROPS -----------------
@app.route("/api/filter-crops", methods=["GET"])
def filter_crops():
    crop = request.args.get("crop")
    state = request.args.get("state")
    market = request.args.get("market")

    params = {
        "api-key": API_KEY,
        "format": "json",
        "filters[commodity]": crop,
        "filters[state]": state,
        "filters[market]": market,
        "limit": 20
    }

    response = requests.get(BASE_URL, params=params)
    data = response.json()

    if not data.get("records"):
        return jsonify({"error": "No data found"})

    result = []
    for r in data["records"]:
        result.append({
            "crop": r["commodity"],
            "market": r["market"],
            "state": r["state"],
            "date": r["arrival_date"],
            "modal_price": int(r["modal_price"])
        })

    return jsonify({"data": result})

# ----------------- STATES -----------------
@app.route("/api/states", methods=["GET"])
def get_states():
    crop = request.args.get("crop")
    params = {
        "api-key": API_KEY,
        "format": "json",
        "filters[commodity]": crop,
        "fields": "state",
        "distinct": "true",
        "limit": 500
    }
    response = requests.get(BASE_URL, params=params)
    data = response.json()
    states = sorted({r["state"] for r in data.get("records", [])})
    return jsonify({"states": states})

# ----------------- MARKETS -----------------
@app.route("/api/markets", methods=["GET"])
def get_markets():
    crop = request.args.get("crop")
    state = request.args.get("state")
    params = {
        "api-key": API_KEY,
        "format": "json",
        "filters[commodity]": crop,
        "filters[state]": state,
        "fields": "market",
        "distinct": "true",
        "limit": 500
    }
    response = requests.get(BASE_URL, params=params)
    data = response.json()
    markets = sorted({r["market"] for r in data.get("records", [])})
    return jsonify({"markets": markets})
GOOGLE_API_KEY = "AIzaSyB5cROuoOcFD3vhPH0bVprDwT5fML2166g"
genai.configure(api_key=GOOGLE_API_KEY)
model = genai.GenerativeModel("gemini-2.5-flash")

def agriculture_chatbot(prompt):
    try:
        agriculture_prompt = f"""
        You are an expert agriculture assistant.
        Answer in simple and clear language.
        Question: {prompt}
        """
        response = model.generate_content(agriculture_prompt)
        return response.text
    except Exception as e:
        return f"Error: {e}"

# API route
@app.route("/chat", methods=["POST"])
def chat():
    data = request.json
    user_input = data.get("prompt", "")
    answer = agriculture_chatbot(user_input)
    return jsonify({"response": answer})


model4 = joblib.load("models/irrigation_model.pkl")
GROWTH_STAGE_MAP = {
    1: "Seedling",
    2: "Vegetative",
    3: "Flowering",
    4: "Mature",
    5: "Harvest"
}
CROP_TYPE_MAP = {
    "Wheat": 1,
    "Corn": 2,
    "Rice": 3,
    "Soybean": 4,
    "Barley": 5
}
SUSYA_API_URL = "https://susya.onrender.com"

@app.route("/detect-disease", methods=["POST"])
def detect_disease():
    try:
        if "image" not in request.files:
            return jsonify({"error": "No image uploaded"}), 400

        file = request.files["image"]
        img_bytes = file.read()

        if not img_bytes:
            return jsonify({"error": "Empty image file"}), 400

        img_base64 = base64.b64encode(img_bytes).decode("utf-8")

        payload = {"image": img_base64}

        res = requests.post(SUSYA_API_URL, json=payload, timeout=30)

        # DEBUG: print response text
        print("SUSYA response:", res.text)

        if res.status_code != 200:
            return jsonify({
                "error": "SUSYA API error",
                "status_code": res.status_code,
                "details": res.text
            }), 500

        return jsonify(res.json())

    except Exception as e:
        print("Backend error:", str(e))
        return jsonify({"error": "Internal server error", "details": str(e)}), 500


def run_irrigation_prediction(soil_moisture, crop_type, rain_probability, growth_state):
    
    if rain_probability == 100:
        return {
            "water_level": 0,
            "flow_rate": 0,
            "irrigation_duration": 0,
            "note": "Rain probability is 100%. Irrigation not recommended."
        }

    if soil_moisture == 100:
        return {
            "water_level": 0,
            "flow_rate": 0,
            "irrigation_duration": 0,
            "note": "Soil moisture is at 100%. Irrigation not required."
        }

    # 🔑 MAP STRING → NUMBER
    crop_num = CROP_TYPE_MAP.get(crop_type)
    if crop_num is None:
        raise ValueError(f"Invalid crop type: {crop_type}")

    features = [soil_moisture, crop_num, rain_probability, growth_state]
    prediction = model4.predict([features])[0]

    return {
        "water_level": float(prediction[0]),
        "flow_rate": float(prediction[1]),
        "irrigation_duration": float(prediction[2])
    }

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json()

        result = run_irrigation_prediction(
            data.get("soil_moisture"),
            int(data.get("crop_type")),
            data.get("rain_probability"),
            data.get("growth_state")
        )

        return jsonify(result)

    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/update_land_details", methods=["POST"])
@login_required
def update_land_details():
    user_id = session["user_id"]
    data = request.get_json()

    land_id = data.get("land_id")
    soil_moisture = data.get("soil_moisture")
    rain_probability = data.get("rain_probability")
    growth_stage = data.get("growth_stage")  # numeric or enum
    crop_type = data.get("crop_type")        # REQUIRED for prediction
    growth_stage_num = int(growth_stage)
    growth_stage_enum = GROWTH_STAGE_MAP[growth_stage_num]
    if crop_type is None:
        return jsonify({"success": False, "message": "crop_type missing"}), 400

    required = [land_id, soil_moisture, rain_probability, growth_stage, crop_type]
    if any(v is None for v in required):
        return jsonify({"success": False, "message": "Missing fields"}), 400


    try:
        # 1️⃣ Run prediction
        prediction = run_irrigation_prediction(
            soil_moisture,
            crop_type,
            rain_probability,
            growth_stage
        )

        conn = get_db_connection()
        cursor = conn.cursor()

        # 2️⃣ Update land + prediction results
        cursor.execute("""
    UPDATE irrigation_details
    SET soil_moisture=%s,
        rain_probability=%s,
        growth_stage=%s,
        water_level=%s,
        flow_rate=%s,
        irrigation_duration=%s
    WHERE user_id=%s AND land_id=%s
    ORDER BY id DESC
    LIMIT 1
""", (
    soil_moisture,
    rain_probability,
    growth_stage_enum,   # ✅ ENUM string
    prediction["water_level"],
    prediction["flow_rate"],
    prediction["irrigation_duration"],
    user_id,
    land_id
))


        conn.commit()
        cursor.close()
        conn.close()

        return jsonify({
            "success": True,
            "message": "Land details & prediction saved",
            "prediction": prediction
        })

    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500

@app.route("/update_timer", methods=["POST"])
@login_required
def update_timer():
    """
    Updates only the timer for a specific land.
    Expects JSON: { "land_id": int, "timer": "HH:MM:SS" }
    """
    user_id = session["user_id"]
    data = request.get_json()

    land_id = data.get("land_id")
    timer = data.get("timer")  # string like "00:12:34"

    if not land_id or not timer:
        return jsonify({"success": False, "message": "Land ID and timer are required"}), 400

    try:
        conn = get_db_connection()
        cursor = conn.cursor()

        cursor.execute("""
            UPDATE irrigation_details
            SET timer=%s
            WHERE user_id=%s AND land_id=%s
            ORDER BY id DESC
            LIMIT 1
        """, (timer, user_id, land_id))

        conn.commit()
        cursor.close()
        conn.close()

        return jsonify({"success": True, "message": "Timer updated successfully!"})
    except Error as e:
        return jsonify({"success": False, "message": str(e)}), 500

@app.route("/get_live_land/<int:land_id>", methods=["GET"])
@login_required
def get_live_land(land_id):
    """
    Returns the latest land details including the timer.
    """
    user_id = session["user_id"]

    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    # Get latest entry for this land
    cursor.execute("""
        SELECT *
        FROM irrigation_details
        WHERE user_id=%s AND land_id=%s
        ORDER BY id DESC
        LIMIT 1
    """, (user_id, land_id))

    row = cursor.fetchone()
    cursor.close()
    conn.close()

    if not row:
        return jsonify({"success": False, "message": "Land not found"}), 404

    return jsonify({"success": True, "data": row})


@app.route("/get_land_irrigation/<int:land_id>", methods=["GET"])
@login_required
def get_land_irrigation(land_id):
    user_id = session["user_id"]

    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("""
        SELECT *
        FROM irrigation_details
        WHERE user_id=%s AND land_id=%s
        ORDER BY id DESC
        LIMIT 1
    """, (user_id, land_id))

    row = cursor.fetchone()
    cursor.close()
    conn.close()

    return jsonify({"success": True, "data": row})
@app.route("/get_all_land_irrigation", methods=["GET"])
@login_required
def get_all_land_irrigation():
    user_id = session["user_id"]

    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("""
        SELECT t1.*
        FROM irrigation_details t1
        INNER JOIN (
            SELECT land_id, MAX(id) AS max_id
            FROM irrigation_details
            WHERE user_id = %s
            GROUP BY land_id
        ) t2 ON t1.id = t2.max_id
        ORDER BY t1.land_id
    """, (user_id,))

    rows = cursor.fetchall()
    cursor.close()
    conn.close()

    return jsonify({"success": True, "data": rows})

@app.route("/update_bore_status", methods=["POST"])

def update_bore_status():
    user_id = session["user_id"]
    data = request.json

    land_id = data.get("land_id")
    bore_status = data.get("bore_status")  # Active / Inactive

    if bore_status not in ["Active", "Inactive"]:
        return jsonify({"success": False}), 400

    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("""
        UPDATE irrigation_details
        SET bore_status=%s
        WHERE user_id=%s AND land_id=%s
        ORDER BY id DESC
        LIMIT 1
    """, (bore_status, user_id, land_id))

    conn.commit()
    cursor.close()
    conn.close()

    return jsonify({"success": True})
@app.route("/complete_irrigation", methods=["POST"])
@login_required
def complete_irrigation():
    user_id = session["user_id"]
    data = request.get_json()
    land_id = data.get("land_id")

    if not land_id:
        return jsonify({"success": False, "message": "land_id required"}), 400

    try:
        conn = get_db_connection()
        cursor = conn.cursor()

        # ✅ Set soil moisture to 100 when irrigation completes
        cursor.execute("""
            UPDATE irrigation_details
            SET soil_moisture = 100,
                bore_status = 'Inactive'
            WHERE user_id=%s AND land_id=%s
            ORDER BY id DESC
            LIMIT 1
        """, (user_id, land_id))

        conn.commit()
        cursor.close()
        conn.close()

        return jsonify({
            "success": True,
            "message": "Irrigation completed, soil moisture set to 100"
        })

    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500

if __name__ == "__main__":
    app.run(port=5050, debug=True)