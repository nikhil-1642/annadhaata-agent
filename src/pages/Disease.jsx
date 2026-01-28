import React, { useState } from "react";
import axios from "axios";

/* ================== TRANSLATIONS ================== */
const translations = {
  "en-US": { title: "Plant Disease Detection", upload: "Choose Image", detect: "Detect Disease", detecting: "Detecting...", result: "Result", plant: "Plant", disease: "Disease", remedy: "Remedy", language: "Language" },
  "hi-IN": { title: "पौधों की बीमारी पहचान", upload: "चित्र चुनें", detect: "बीमारी पहचानें", detecting: "जांच हो रही है...", result: "परिणाम", plant: "पौधा", disease: "बीमारी", remedy: "उपाय", language: "भाषा" },
  "te-IN": { title: "మొక్క వ్యాధి గుర్తింపు", upload: "చిత్రాన్ని ఎంచుకోండి", detect: "వ్యాధిని గుర్తించండి", detecting: "గుర్తిస్తోంది...", result: "ఫలితం", plant: "మొక్క", disease: "వ్యాధి", remedy: "చికిత్స", language: "భాష" },
  "ta-IN": { title: "தாவர நோய் கண்டறிதல்", upload: "படத்தை தேர்ந்தெடுக்கவும்", detect: "நோயை கண்டறி", detecting: "கண்டறிகிறது...", result: "முடிவு", plant: "தாவரம்", disease: "நோய்", remedy: "தீர்வு", language: "மொழி" },
  "kn-IN": { title: "ಸಸ್ಯ ರೋಗ ಪತ್ತೆ", upload: "ಚಿತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ", detect: "ರೋಗ ಪತ್ತೆಹಚ್ಚಿ", detecting: "ಪತ್ತೆಹಚ್ಚುತ್ತಿದೆ...", result: "ಫಲಿತಾಂಶ", plant: "ಸಸ್ಯ", disease: "ರೋಗ", remedy: "ಪರಿಹಾರ", language: "ಭಾಷೆ" }
};

/* ================== COMPONENT ================== */
function DiseaseForm() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState("en-US");
  const [speakingField, setSpeakingField] = useState(null); // which field is currently speaking

  const t = translations[language];

  /* ---------- Translate Helper ---------- */
  const translateText = async (text, lang) => {
    if (lang === "en-US") return text;
    const langMap = { "hi-IN": "hi", "te-IN": "te", "ta-IN": "ta", "kn-IN": "kn" };
    const res = await axios.post("http://localhost:5050/translate", { text, dest: langMap[lang] });
    return res.data.translated_text;
  };

  /* ---------- Handlers ---------- */
  const handleFileChange = (e) => setFile(e.target.files[0]);

  const uploadAndDetect = async () => {
    if (!file) return alert("Please upload an image");
    setLoading(true);
    setResult(null);

    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await axios.post("http://localhost:5050/detect-disease", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      let { plant, disease, remedy } = res.data;

      if (language !== "en-US") {
        plant = await translateText(plant, language);
        disease = await translateText(disease, language);
        remedy = await translateText(remedy, language);
      }

      setResult({ plant, disease, remedy });
    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  /* ---------- Speaker ---------- */
  const handleSpeak = (text, field) => {
    if (!window.speechSynthesis) return;

    if (speakingField === field) {
      // Stop if already speaking this field
      window.speechSynthesis.cancel();
      setSpeakingField(null);
      return;
    }

    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = language; // e.g., "hi-IN", "te-IN"
    u.rate = 0.9;
    u.onend = () => setSpeakingField(null);
    window.speechSynthesis.speak(u);
    setSpeakingField(field);
  };

  /* ================== UI ================== */
  return (
    <div style={{ maxWidth: 520, margin: "40px auto", padding: 20, borderRadius: 8, background: "#f9f9f9", boxShadow: "0 2px 10px rgba(0,0,0,0.1)" }}>
      {/* Language Selector */}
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

      <h2>🌱 {t.title}</h2>

      {/* File Upload */}
      <label style={{ display: "block", marginBottom: 8 }}>{t.upload}</label>
      <input type="file" onChange={handleFileChange} style={{ marginBottom: 15 }} />

      <button onClick={uploadAndDetect} disabled={loading} style={{ width: "100%", padding: 10, background: "#2e7d32", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer" }}>
        {loading ? t.detecting : t.detect}
      </button>

      {/* Result */}
      {result && (
        <div style={{ marginTop: 20, padding: 15, background: "#e8f5e9", borderRadius: 6 }}>
          <h3>✅ {t.result}</h3>

          

          <p>
            <strong>{t.disease}:</strong> {result.disease}
            <span style={{ cursor: "pointer", marginLeft: 8 }} onClick={() => handleSpeak(result.disease, "disease")}>
              {speakingField === "disease" ? "🔇" : "🔊"}
            </span>
          </p>

          <p>
            <strong>{t.remedy}:</strong> {result.remedy}
            <span style={{ cursor: "pointer", marginLeft: 8 }} onClick={() => handleSpeak(result.remedy, "remedy")}>
              {speakingField === "remedy" ? "🔇" : "🔊"}
            </span>
          </p>
        </div>
      )}
    </div>
  );
}

export default DiseaseForm;
