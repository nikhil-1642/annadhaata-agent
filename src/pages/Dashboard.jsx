import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

const Dashboard = () => {
  const [language, setLanguage] = useState("te-IN");
  const [speakingFeature, setSpeakingFeature] = useState(null); // track which feature is speaking
  const navigate = useNavigate();

  // 🔊 Speak function with toggle
  const speak = (text, featureKey) => {
    if (!window.speechSynthesis) return;

    // If already speaking this feature, stop
    if (speakingFeature === featureKey) {
      window.speechSynthesis.cancel();
      setSpeakingFeature(null);
      return;
    }

    window.speechSynthesis.cancel(); // stop any current speech
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language;
    utterance.rate = 0.9;
    utterance.onend = () => setSpeakingFeature(null);
    window.speechSynthesis.speak(utterance);
    setSpeakingFeature(featureKey);
  };

  // 🌍 Languages
  const languages = {
    "te-IN": "తెలుగు",
    "en-US": "English",
    "hi-IN": "हिंदी",
    "ta-IN": "தமிழ்",
    "kn-IN": "ಕನ್ನಡ"
  };

  // 🧠 Feature titles + descriptions (ALL 8, ALL LANGUAGES)
  const featureData = {
    fertilizer: {
      title: {
        "te-IN": "స్మార్ట్ ఎరువుల సిఫార్సు",
        "en-US": "Smart Fertilizer Recommendation",
        "hi-IN": "स्मार्ट उर्वरक सिफारिश",
        "ta-IN": "ஸ்மார்ட் உர பரிந்துரை",
        "kn-IN": "ಸ್ಮಾರ್ಟ್ ಗೊಬ್ಬರ ಶಿಫಾರಸು"
      },
      desc: {
        "te-IN": "మీ పంటకు అవసరమైన సరైన ఎరువులను సూచిస్తుంది.",
        "en-US": "Suggests the right fertilizer for your crop.",
        "hi-IN": "फसल के लिए सही उर्वरक सुझाता है।",
        "ta-IN": "உங்கள் பயிருக்கு சரியான உரத்தை பரிந்துரைக்கிறது.",
        "kn-IN": "ನಿಮ್ಮ ಬೆಳೆಗಾಗಿ ಸರಿಯಾದ ಗೊಬ್ಬರವನ್ನು ಸೂಚಿಸುತ್ತದೆ."
      }
    },
    irrigation: {
      title: {
        "te-IN": "ఆటోమేటిక్ నీటిపోసే షెడ్యూల్",
        "en-US": "Automated Irrigation Scheduling",
        "hi-IN": "स्वचालित सिंचाई शेड्यूल",
        "ta-IN": "தானியங்கி நீர்ப்பாசன திட்டம்",
        "kn-IN": "ಸ್ವಯಂಚಾಲಿತ ನೀರಾವರಿ ವೇಳಾಪಟ್ಟಿ"
      },
      desc: {
        "te-IN": "సరైన సమయంలో సరైన పరిమాణంలో నీరు అందిస్తుంది.",
        "en-US": "Provides water at the right time and quantity.",
        "hi-IN": "सही समय पर सही मात्रा में पानी देता है।",
        "ta-IN": "சரியான நேரத்தில் சரியான அளவு நீரை வழங்குகிறது.",
        "kn-IN": "ಸರಿಯಾದ ಸಮಯದಲ್ಲಿ ಸರಿಯಾದ ಪ್ರಮಾಣದ ನೀರನ್ನು ಒದಗಿಸುತ್ತದೆ."
      }
    },
    yield: {
      title: {
        "te-IN": "పంట దిగుబడి అంచనా",
        "en-US": "Crop Yield Prediction",
        "hi-IN": "फसल उत्पादन अनुमान",
        "ta-IN": "பயிர் மகசூல் கணிப்பு",
        "kn-IN": "ಬೆಳೆ ಉತ್ಪಾದನೆ ಅಂದಾಜು"
      },
      desc: {
        "te-IN": "పంట దిగుబడిని ముందుగానే అంచనా వేస్తుంది.",
        "en-US": "Predicts crop yield in advance.",
        "hi-IN": "पहले से फसल उत्पादन का अनुमान लगाता है।",
        "ta-IN": "முன்னதாகவே மகசூலை கணிக்கிறது.",
        "kn-IN": "ಮುಂಚಿತವಾಗಿ ಬೆಳೆ ಉತ್ಪಾದನೆಯನ್ನು ಅಂದಾಜಿಸುತ್ತದೆ."
      }
    },
    disease: {
      title: {
        "te-IN": "AI ఆధారిత రోగ నిర్ధారణ",
        "en-US": "AI Disease Detection",
        "hi-IN": "एआई रोग पहचान",
        "ta-IN": "AI நோய் கண்டறிதல்",
        "kn-IN": "AI ರೋಗ ಪತ್ತೆ"
      },
      desc: {
        "te-IN": "పంటలలో రోగాలను గుర్తించి పరిష్కారం సూచిస్తుంది.",
        "en-US": "Detects crop diseases and suggests solutions.",
        "hi-IN": "फसल रोग पहचानकर समाधान बताता है।",
        "ta-IN": "பயிர் நோய்களை கண்டறிந்து தீர்வு கூறுகிறது.",
        "kn-IN": "ಬೆಳೆ ರೋಗಗಳನ್ನು ಪತ್ತೆ ಮಾಡಿ ಪರಿಹಾರ ಸೂಚಿಸುತ್ತದೆ."
      }
    },
    market: {
      title: {
        "te-IN": "మార్కెట్ ట్రెండ్స్",
        "en-US": "Market Trends",
        "hi-IN": "बाज़ार रुझान",
        "ta-IN": "சந்தை போக்குகள்",
        "kn-IN": "ಮಾರುಕಟ್ಟೆ ಪ್ರವೃತ್ತಿಗಳು"
      },
      desc: {
        "te-IN": "పంటల తాజా ధరల సమాచారాన్ని అందిస్తుంది.",
        "en-US": "Shows real-time crop price information.",
        "hi-IN": "फसल के ताज़ा दाम दिखाता है।",
        "ta-IN": "பயிர்களின் தற்போதைய விலைகளை காட்டுகிறது.",
        "kn-IN": "ಬೆಳೆಗಳ ಇತ್ತೀಚಿನ ಬೆಲೆಗಳನ್ನು ತೋರಿಸುತ್ತದೆ."
      }
    },
    crop: {
      title: {
        "te-IN": "పంట సిఫార్సు",
        "en-US": "Crop Recommendation",
        "hi-IN": "फसल सिफारिश",
        "ta-IN": "பயிர் பரிந்துரை",
        "kn-IN": "ಬೆಳೆ ಶಿಫಾರಸು"
      },
      desc: {
        "te-IN": "మట్టి మరియు వాతావరణానికి తగిన పంటను సూచిస్తుంది.",
        "en-US": "Recommends crops based on soil and climate.",
        "hi-IN": "मिट्टी और मौसम के अनुसार फसल सुझाता है।",
        "ta-IN": "மண் மற்றும் காலநிலைக்கு ஏற்ற பயிர் பரிந்துரை.",
        "kn-IN": "ಮಣ್ಣು ಮತ್ತು ಹವಾಮಾನ ಆಧಾರಿತ ಬೆಳೆ ಶಿಫಾರಸು."
      }
    },
    chatbot: {
      title: {
        "te-IN": "AI చాట్‌బాట్",
        "en-US": "AI Chatbot",
        "hi-IN": "एआई चैटबॉट",
        "ta-IN": "AI சாட்பாட்",
        "kn-IN": "AI ಚಾಟ್‌ಬಾಟ್"
      },
      desc: {
        "te-IN": "వ్యవసాయ ప్రశ్నలకు వెంటనే సమాధానం ఇస్తుంది.",
        "en-US": "Answers agriculture-related questions instantly.",
        "hi-IN": "कृषि प्रश्नों के तुरंत उत्तर देता है।",
        "ta-IN": "விவசாய கேள்விகளுக்கு உடனடி பதில்.",
        "kn-IN": "ಕೃಷಿ ಪ್ರಶ್ನೆಗಳಿಗೆ ತಕ್ಷಣ ಉತ್ತರಿಸುತ್ತದೆ."
      }
    },
    profile: {
      title: {
        "te-IN": "ప్రొఫైల్",
        "en-US": "Profile",
        "hi-IN": "प्रोफ़ाइल",
        "ta-IN": "சுயவிவரம்",
        "kn-IN": "ಪ್ರೊಫೈಲ್"
      },
      desc: {
        "te-IN": "మీ వ్యక్తిగత వివరాలను నిర్వహించవచ్చు.",
        "en-US": "Manage your personal details.",
        "hi-IN": "अपनी व्यक्तिगत जानकारी प्रबंधित करें।",
        "ta-IN": "உங்கள் தனிப்பட்ட விவரங்களை நிர்வகிக்கவும்.",
        "kn-IN": "ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ವಿವರಗಳನ್ನು ನಿರ್ವಹಿಸಿ."
      }
    }
  };

  const features = [
    { id: 1, key: "fertilizer", icon: "🌱", route: "/fertilizer" },
    { id: 2, key: "irrigation", icon: "💧", route: "/irrigation" },
    { id: 3, key: "yield", icon: "📊", route: "/yield" },
    { id: 4, key: "disease", icon: "🦠", route: "/disease" },
    { id: 5, key: "market", icon: "💹", route: "/market" },
    { id: 6, key: "crop", icon: "🌾", route: "/crop" },
    { id: 7, key: "chatbot", icon: "🤖", route: "/chatbot" },
    { id: 8, key: "profile", icon: "👤", route: "/profile" }
  ];

  // 🔊 Read all features in selected language
  const speakAllFeatures = () => {
    const text = features
      .map(
        (f) =>
          `${f.id} for ${featureData[f.key].title[language]}. ${featureData[f.key].desc[language]}`
      )
      .join(" ");
    speak(text, "all");
  };

  return (
    <div className="dashboard">
      <header className="header">
        <h1>🌾 Smart Agriculture Dashboard</h1>

        <div>
          <select
            className="language-select"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            {Object.entries(languages).map(([code, label]) => (
              <option key={code} value={code}>
                {label}
              </option>
            ))}
          </select>

          <button
            className="speaker-btn"
            style={{ marginLeft: "10px" }}
            onClick={() =>
              speakAllFeatures(
                features
                  .map(
                    (f) =>
                      `${f.id} for ${featureData[f.key].title[language]}. ${featureData[f.key].desc[language]}`
                  )
                  .join(" "),
                "all"
              )
            }
          >
            {speakingFeature === "all" ? "🔇" : "🔊"} Read All (1–8)
          </button>
        </div>
      </header>

      <div className="features-grid">
        {features.map((f) => (
          <div
            key={f.key}
            className="feature-card"
            onClick={() => navigate(f.route)}
          >
            <div className="number">{f.id}</div>
            <div className="icon">{f.icon}</div>
            <h3>{featureData[f.key].title[language]}</h3>
            <p>{featureData[f.key].desc[language]}</p>

            <button
              className="speaker-btn"
              onClick={(e) => {
                e.stopPropagation();
                speak(
                  featureData[f.key].title[language] +
                    ". " +
                    featureData[f.key].desc[language],
                  f.key
                );
              }}
            >
              {speakingFeature === f.key ? "🔇" : "🔊"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
