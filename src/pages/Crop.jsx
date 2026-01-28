
import React, { useState } from "react";
import axios from "axios";

/* ================== TRANSLATIONS ================== */
const translations = {
  "en-US": {
    title: "Crop Recommendation",
    language: "Language",
    submit: "Predict Crop",
    predicting: "Predicting...",
    result: "Result",
    crop: "Crop",
    confidence: "Confidence",
    modelUsed: "Model Used",
    soil: "Soil Type",
    model: "Model",
    select: "Select",
    soils: [
      "Loamy Soil",
      "Peaty Soil",
      "Acidic Soil",
      "Neutral Soil",
      "Alkaline Soil"
    ],
    models: {
      random_forest: "Random Forest",
      decision_tree: "Decision Tree",
      naive_bayes: "Naive Bayes"
    },
    fields: {
      Temperature: {
        label: "Temperature (°C)",
        desc: "Average temperature of your region in degree Celsius"
      },
      Humidity: {
        label: "Humidity (%)",
        desc: "Average humidity percentage of your region"
      },
      Rainfall: {
        label: "Rainfall (mm)",
        desc: "Expected rainfall in millimeters"
      },
      PH: {
        label: "Soil pH",
        desc: "Indicates whether soil is acidic or alkaline"
      },
      Nitrogen: {
        label: "Nitrogen (kg/ha)",
        desc: "Nitrogen supports leaf and plant growth"
      },
      Phosphorous: {
        label: "Phosphorous (kg/ha)",
        desc: "Helps in root and flower development"
      },
      Potassium: {
        label: "Potassium (kg/ha)",
        desc: "Improves disease resistance"
      },
      Carbon: {
        label: "Carbon (%)",
        desc: "Organic carbon improves soil fertility"
      }
    }
  },

  "hi-IN": {
    title: "फसल सिफारिश",
    language: "भाषा",
    submit: "फसल बताएं",
    predicting: "अनुमान लगाया जा रहा है...",
    result: "परिणाम",
    crop: "फसल",
    confidence: "विश्वास",
    modelUsed: "मॉडल",
    soil: "मिट्टी का प्रकार",
    model: "मॉडल",
    select: "चुनें",
    soils: [
      "दोमट मिट्टी",
      "पीट मिट्टी",
      "अम्लीय मिट्टी",
      "तटस्थ मिट्टी",
      "क्षारीय मिट्टी"
    ],
    models: {
      random_forest: "रैंडम फॉरेस्ट",
      decision_tree: "डिसीजन ट्री",
      naive_bayes: "नाइव बेयस"
    },
    fields: {
      Temperature: { label: "तापमान (°C)", desc: "औसत तापमान" },
      Humidity: { label: "नमी (%)", desc: "औसत नमी" },
      Rainfall: { label: "वर्षा (मिमी)", desc: "अनुमानित वर्षा" },
      PH: { label: "मिट्टी का pH", desc: "अम्लीय या क्षारीय" },
      Nitrogen: { label: "नाइट्रोजन", desc: "पत्तियों की वृद्धि" },
      Phosphorous: { label: "फॉस्फोरस", desc: "जड़ विकास" },
      Potassium: { label: "पोटैशियम", desc: "रोग प्रतिरोध" },
      Carbon: { label: "कार्बन", desc: "मिट्टी की उर्वरता" }
    }
  },

  "te-IN": {
    title: "పంట సిఫార్సు",
    language: "భాష",
    submit: "పంట అంచనా",
    predicting: "లెక్కిస్తోంది...",
    result: "ఫలితం",
    crop: "పంట",
    confidence: "నమ్మకం",
    modelUsed: "మోడల్",
    soil: "నేల రకం",
    model: "మోడల్",
    select: "ఎంచుకోండి",
    soils: [
      "లోమీ నేల",
      "పీటి నేల",
      "ఆమ్ల నేల",
      "న్యూట్రల్ నేల",
      "క్షార నేల"
    ],
    models: {
      random_forest: "రాండమ్ ఫారెస్ట్",
      decision_tree: "డెసిషన్ ట్రీ",
      naive_bayes: "నైవ్ బేయెస్"
    },
    fields: {
      Temperature: { label: "ఉష్ణోగ్రత", desc: "సగటు ఉష్ణోగ్రత" },
      Humidity: { label: "ఆర్ద్రత", desc: "సగటు ఆర్ద్రత" },
      Rainfall: { label: "వర్షపాతం", desc: "అంచనా వర్షపాతం" },
      PH: { label: "నేల pH", desc: "ఆమ్లత లేదా క్షారత" },
      Nitrogen: { label: "నైట్రోజన్", desc: "ఆకు పెరుగుదల" },
      Phosphorous: { label: "ఫాస్ఫరస్", desc: "వేరు పెరుగుదల" },
      Potassium: { label: "పొటాషియం", desc: "రోగ నిరోధకత" },
      Carbon: { label: "కార్బన్", desc: "నేల నాణ్యత" }
    }
  },

  "ta-IN": {
    title: "பயிர் பரிந்துரை",
    language: "மொழி",
    submit: "பயிர் கணிப்பு",
    predicting: "கணக்கிடுகிறது...",
    result: "முடிவு",
    crop: "பயிர்",
    confidence: "நம்பிக்கை",
    modelUsed: "மாதிரி",
    soil: "மண் வகை",
    model: "மாதிரி",
    select: "தேர்வு",
    soils: [
      "லோமி மண்",
      "பீட்டி மண்",
      "அமில மண்",
      "நியூட்ரல் மண்",
      "கார மண்"
    ],
    models: {
      random_forest: "ரேண்டம் ஃபாரஸ்ட்",
      decision_tree: "டிசிஷன் ட்ரீ",
      naive_bayes: "நைவு பேய்ஸ்"
    },
    fields: {
      Temperature: { label: "வெப்பநிலை", desc: "சராசரி வெப்பநிலை" },
      Humidity: { label: "ஈரப்பதம்", desc: "சராசரி ஈரப்பதம்" },
      Rainfall: { label: "மழை", desc: "எதிர்பார்க்கப்படும் மழை" },
      PH: { label: "மண் pH", desc: "அமிலம் அல்லது காரம்" },
      Nitrogen: { label: "நைட்ரஜன்", desc: "இலை வளர்ச்சி" },
      Phosphorous: { label: "பாஸ்பரஸ்", desc: "வேர் வளர்ச்சி" },
      Potassium: { label: "பொட்டாசியம்", desc: "நோய் எதிர்ப்பு" },
      Carbon: { label: "கார்பன்", desc: "மண் வளம்" }
    }
  },

  "kn-IN": {
    title: "ಬೆಳೆ ಶಿಫಾರಸು",
    language: "ಭಾಷೆ",
    submit: "ಬೆಳೆ ಊಹಿಸಿ",
    predicting: "ಲೆಕ್ಕ ಹಾಕುತ್ತಿದೆ...",
    result: "ಫಲಿತಾಂಶ",
    crop: "ಬೆಳೆ",
    confidence: "ವಿಶ್ವಾಸ",
    modelUsed: "ಮಾದರಿ",
    soil: "ಮಣ್ಣಿನ ವಿಧ",
    model: "ಮಾದರಿ",
    select: "ಆಯ್ಕೆ",
    soils: [
      "ಲೋಮಿ ಮಣ್ಣು",
      "ಪೀಟಿ ಮಣ್ಣು",
      "ಆಮ್ಲೀಯ ಮಣ್ಣು",
      "ನ್ಯೂಟ್ರಲ್ ಮಣ್ಣು",
      "ಕ್ಷಾರ ಮಣ್ಣು"
    ],
    models: {
      random_forest: "ರ್ಯಾಂಡಮ್ ಫಾರೆಸ್ಟ್",
      decision_tree: "ಡಿಸಿಷನ್ ಟ್ರೀ",
      naive_bayes: "ನೈವ್ ಬೇಯ್ಸ್"
    },
    fields: {
      Temperature: { label: "ತಾಪಮಾನ", desc: "ಸರಾಸರಿ ತಾಪಮಾನ" },
      Humidity: { label: "ಆದ್ರತೆ", desc: "ಸರಾಸರಿ ಆದ್ರತೆ" },
      Rainfall: { label: "ಮಳೆ", desc: "ಅಂದಾಜು ಮಳೆ" },
      PH: { label: "ಮಣ್ಣಿನ pH", desc: "ಆಮ್ಲ ಅಥವಾ ಕ್ಷಾರ" },
      Nitrogen: { label: "ನೈಟ್ರೋಜನ್", desc: "ಎಲೆ ಬೆಳವಣಿಗೆ" },
      Phosphorous: { label: "ಫಾಸ್ಫರಸ್", desc: "ಬೇರು ಬೆಳವಣಿಗೆ" },
      Potassium: { label: "ಪೊಟ್ಯಾಸಿಯಂ", desc: "ರೋಗ ನಿರೋಧಕ" },
      Carbon: { label: "ಕಾರ್ಬನ್", desc: "ಮಣ್ಣಿನ ಉರ್ವರತೆ" }
    }
  }
};


/* ================== DATASET RANGES ================== */
const ranges = {
  Temperature: [9.94, 54.78],
  Humidity: [10.2, 99.65],
  Rainfall: [20.76, 385.09],
  PH: [3.69, 9.41],
  Nitrogen: [50.58, 96.2],
  Phosphorous: [32.9, 149.1],
  Potassium: [41.84, 149.22],
  Carbon: [0.5, 2.5]
};

/* ================== SPEECH ================== */
const speak = (text, lang, field, active, setActive) => {
  if (!window.speechSynthesis) return;

  if (active === field) {
    window.speechSynthesis.cancel();
    setActive(null);
    return;
  }

  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  u.rate = 0.9;
  u.onend = () => setActive(null);
  window.speechSynthesis.speak(u);
  setActive(field);
};

const Speaker = ({ text, lang, field, active, setActive }) => (
  <span
    onClick={() => speak(text, lang, field, active, setActive)}
    style={{ cursor: "pointer", marginLeft: 6 }}
    title="Listen"
  >
    {active === field ? "🔇" : "🔊"}
  </span>
);

/* ================== COMPONENT ================== */
const CropRecommendation = () => {
  const [language, setLanguage] = useState("en-US");
  const t = translations[language];
  const [speaking, setSpeaking] = useState(null);

  const [formData, setFormData] = useState({
    Temperature: "",
    Humidity: "",
    Rainfall: "",
    PH: "",
    Nitrogen: "",
    Phosphorous: "",
    Potassium: "",
    Carbon: "",
    Soil: "",
    model: "random_forest"
  });
const translateText = async (text, lang) => {
  if (lang === "en-US") return text;

  const langMap = {
    "hi-IN": "hi",
    "te-IN": "te",
    "ta-IN": "ta",
    "kn-IN": "kn"
  };

  const res = await axios.post(
    "http://localhost:5050/translate",
    {
      text,
      dest: langMap[lang]
    }
  );

  return res.data.translated_text;
};

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    const payload = {
      ...formData,
      Temperature: Number(formData.Temperature),
      Humidity: Number(formData.Humidity),
      Rainfall: Number(formData.Rainfall),
      PH: Number(formData.PH),
      Nitrogen: Number(formData.Nitrogen),
      Phosphorous: Number(formData.Phosphorous),
      Potassium: Number(formData.Potassium),
      Carbon: Number(formData.Carbon)
    };

   const res = await axios.post(
  "http://localhost:5050/crop_recommendation",
  payload,
  { withCredentials: true }
);


    if (res.data.success) {
  let crop = res.data.recommended_crop;
  let modelUsed = res.data.model_used;

  if (language !== "en-US") {
    crop = await translateText(crop, language);
    modelUsed = await translateText(modelUsed.replace("_", " "), language);
  }

  setResult({
    recommended_crop: crop,
    confidence: res.data.confidence,
    model_used: modelUsed
  });
}

  };

  return (
    <div style={{
      maxWidth: 700,
      margin: "40px auto",
      padding: 20,
      borderRadius: 8,
      background: "#f9f9f9",
      boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
    }}>
      {/* Language */}
      <div style={{ textAlign: "right", marginBottom: 10 }}>
        {t.language}:{" "}
        <select value={language} onChange={(e) => setLanguage(e.target.value)}>
          <option value="en-US">English</option>
          <option value="hi-IN">Hindi</option>
          <option value="te-IN">Telugu</option>
          <option value="ta-IN">Tamil</option>
          <option value="kn-IN">Kannada</option>
        </select>
      </div>

      <h2>🌾 {t.title}</h2>

      <form onSubmit={handleSubmit}>
        {/* Numeric fields */}
        {Object.keys(ranges).map((f) => {
          const [min, max] = ranges[f];
          const voiceText = `${t.fields[f].desc}. Valid range is from ${min} to ${max}.`;

          return (
            <div key={f} style={{ marginBottom: 15 }}>
              <label>
                {t.fields[f].label}
                <Speaker
                  text={voiceText}
                  lang={language}
                  field={f}
                  active={speaking}
                  setActive={setSpeaking}
                />
              </label>
              <input
                type="number"
                name={f}
                min={min}
                max={max}
                step="any"
                value={formData[f]}
                onChange={handleChange}
                required
                style={{ width: "100%", padding: 8 }}
              />
              <small style={{ color: "#555" }}>
                Range: {min} – {max}
              </small>
            </div>
          );
        })}

        {/* Soil */}
        <div style={{ marginBottom: 15 }}>
          <label>
            {t.soil}
            <Speaker
              text={`Select the soil type of your land.`}
              lang={language}
              field="soil"
              active={speaking}
              setActive={setSpeaking}
            />
          </label>
          <select
            name="Soil"
            value={formData.Soil}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: 8 }}
          >
            <option value="">{t.select}</option>
            {translations["en-US"].soils.map((soil) => (
              <option key={soil} value={soil}>{soil}</option>
            ))}
          </select>
        </div>

        {/* Model */}
        <div style={{ marginBottom: 20 }}>
          <label>
            {t.model}
            <Speaker
              text="Select the machine learning model used for prediction."
              lang={language}
              field="model"
              active={speaking}
              setActive={setSpeaking}
            />
          </label>
          <select
            name="model"
            value={formData.model}
            onChange={handleChange}
            style={{ width: "100%", padding: 8 }}
          >
            {Object.entries(t.models).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: 12,
            background: "#2e7d32",
            color: "#fff",
            border: "none",
            borderRadius: 4,
            cursor: "pointer"
          }}
        >
          {loading ? t.predicting : t.submit}
        </button>
      </form>

      {/* Result */}
      {result && (
        <div style={{
          marginTop: 25,
          padding: 15,
          background: "#e8f5e9",
          borderRadius: 6
        }}>
          <h3>✅ {t.result}</h3>
          <p><strong>{t.crop}:</strong> {result.recommended_crop}</p>
          <p><strong>{t.confidence}:</strong> {(result.confidence * 100).toFixed(2)}%</p>
          <p><strong>{t.modelUsed}:</strong> {result.model_used}</p>
        </div>
      )}
    </div>
  );
};

export default CropRecommendation;
