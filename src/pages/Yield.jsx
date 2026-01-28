import React, { useState } from "react";
import axios from "axios";

/* ================== TRANSLATIONS ================== */
/* ================== TRANSLATIONS ================== */
const translations = {

  /* ================== ENGLISH ================== */
  "en-US": {
    title: "Crop Yield Prediction",
    language: "Language",
    submit: "Predict Yield",
    calculating: "Predicting...",
    resultTitle: "Yield Prediction Result",
    predictedYield: "Predicted Yield (tons/hectare)",

    cropLabel: "Crop",
    seasonLabel: "Season",
    stateLabel: "State",

    inputDescriptions: {
      Crop: "Select the crop",
      Crop_Year: "Select year between 1997 and 2020",
      Season: "Select the season",
      State: "Select the state",
      Area: "Cultivated area in hectares",
      Annual_Rainfall: "Annual rainfall in millimeters",
      Fertilizer: "Fertilizer used in kilograms",
      Pesticide: "Pesticide used in kilograms"
    },

    cropOptions: {
      rice: "Rice",
      wheat: "Wheat",
      maize: "Maize",
      cotton: "Cotton",
      sugarcane: "Sugarcane",
      potato: "Potato",
      soyabean: "Soyabean",
      banana: "Banana",
      onion: "Onion",
      groundnut: "Groundnut",
      sunflower: "Sunflower",
      ragi: "Ragi",
      jowar: "Jowar",
      bajra: "Bajra",
      barley: "Barley",
      garlic: "Garlic",
      ginger: "Ginger",
      turmeric: "Turmeric",
      chili: "Chili",
      tomato: "Tomato"
    },numericLabels: {
  cropYear: "Crop Year",
  area: "Area (ha)",
  rainfall: "Annual Rainfall (mm)",
  fertilizer: "Fertilizer (kg)",
  pesticide: "Pesticide (kg)",
  range: "Range"
}
,

    seasonOptions: {
      whole_year: "Whole Year",
      kharif: "Kharif",
      rabi: "Rabi",
      autumn: "Autumn",
      summer: "Summer",
      winter: "Winter"
    },

    stateOptions: {
      andhra_pradesh: "Andhra Pradesh",
      assam: "Assam",
      bihar: "Bihar",
      chhattisgarh: "Chhattisgarh",
      gujarat: "Gujarat",
      haryana: "Haryana",
      karnataka: "Karnataka",
      kerala: "Kerala",
      madhya_pradesh: "Madhya Pradesh",
      maharashtra: "Maharashtra",
      odisha: "Odisha",
      punjab: "Punjab",
      rajasthan: "Rajasthan",
      tamil_nadu: "Tamil Nadu",
      telangana: "Telangana",
      uttar_pradesh: "Uttar Pradesh",
      west_bengal: "West Bengal"
    }
  },

  /* ================== HINDI ================== */
  "hi-IN": {
    title: "फसल उपज पूर्वानुमान",
    language: "भाषा",
    submit: "उपज अनुमान करें",
    calculating: "अनुमान लगाया जा रहा है...",
    resultTitle: "उपज पूर्वानुमान परिणाम",
    predictedYield: "अनुमानित उपज (टन/हेक्टेयर)",

    cropLabel: "फसल",
    seasonLabel: "मौसम",
    stateLabel: "राज्य",

    inputDescriptions: {
      Crop: "फसल चुनें",
      Crop_Year: "1997 से 2020 के बीच वर्ष चुनें",
      Season: "मौसम चुनें",
      State: "राज्य चुनें",
      Area: "खेती का क्षेत्र (हेक्टेयर)",
      Annual_Rainfall: "वार्षिक वर्षा (मिलीमीटर)",
      Fertilizer: "उर्वरक (किलोग्राम)",
      Pesticide: "कीटनाशक (किलोग्राम)"
    },numericLabels: {
  cropYear: "फसल वर्ष",
  area: "क्षेत्र (हेक्टेयर)",
  rainfall: "वार्षिक वर्षा (मिमी)",
  fertilizer: "उर्वरक (किलोग्राम)",
  pesticide: "कीटनाशक (किलोग्राम)",
  range: "सीमा"
}
,

    cropOptions: {
      rice: "धान",
      wheat: "गेहूं",
      maize: "मक्का",
      cotton: "कपास",
      sugarcane: "गन्ना",
      potato: "आलू",
      soyabean: "सोयाबीन",
      banana: "केला",
      onion: "प्याज",
      groundnut: "मूंगफली",
      sunflower: "सूरजमुखी",
      ragi: "रागी",
      jowar: "ज्वार",
      bajra: "बाजरा",
      barley: "जौ",
      garlic: "लहसुन",
      ginger: "अदरक",
      turmeric: "हल्दी",
      chili: "मिर्च",
      tomato: "टमाटर"
    },

    seasonOptions: {
      whole_year: "पूरे वर्ष",
      kharif: "खरीफ",
      rabi: "रबी",
      autumn: "शरद",
      summer: "गर्मी",
      winter: "सर्दी"
    },

    stateOptions: {
      andhra_pradesh: "आंध्र प्रदेश",
      assam: "असम",
      bihar: "बिहार",
      chhattisgarh: "छत्तीसगढ़",
      gujarat: "गुजरात",
      haryana: "हरियाणा",
      karnataka: "कर्नाटक",
      kerala: "केरल",
      madhya_pradesh: "मध्य प्रदेश",
      maharashtra: "महाराष्ट्र",
      odisha: "ओडिशा",
      punjab: "पंजाब",
      rajasthan: "राजस्थान",
      tamil_nadu: "तमिलनाडु",
      telangana: "तेलंगाना",
      uttar_pradesh: "उत्तर प्रदेश",
      west_bengal: "पश्चिम बंगाल"
    }
  },

  /* ================== TELUGU ================== */
  "te-IN": {
    title: "పంట దిగుబడి అంచనా",
    language: "భాష",
    submit: "దిగుబడి అంచనా వేయండి",
    calculating: "అంచనా వేస్తోంది...",
    resultTitle: "దిగుబడి అంచనా ఫలితం",
    predictedYield: "అంచనా దిగుబడి (టన్నులు/హెక్టారు)",

    cropLabel: "పంట",
    seasonLabel: "కాలం",
    stateLabel: "రాష్ట్రం",

    inputDescriptions: {
      Crop: "పంటను ఎంచుకోండి",
      Crop_Year: "1997 నుండి 2020 మధ్య సంవత్సరం",
      Season: "కాలాన్ని ఎంచుకోండి",
      State: "రాష్ట్రాన్ని ఎంచుకోండి",
      Area: "సాగు విస్తీర్ణం (హెక్టార్లు)",
      Annual_Rainfall: "వార్షిక వర్షపాతం (మిమీ)",
      Fertilizer: "ఎరువు (కిలోలు)",
      Pesticide: "పురుగుమందు (కిలోలు)"
    },numericLabels: {
  cropYear: "పంట సంవత్సరం",
  area: "విస్తీర్ణం (హెక్టార్లు)",
  rainfall: "వార్షిక వర్షపాతం (మిమీ)",
  fertilizer: "ఎరువు (కిలోలు)",
  pesticide: "పురుగుమందు (కిలోలు)",
  range: "పరిధి"
}
,

    cropOptions: {
      rice: "వరి",
      wheat: "గోధుమ",
      maize: "మొక్కజొన్న",
      cotton: "పత్తి",
      sugarcane: "చెరకు",
      potato: "బంగాళాదుంప",
      soyabean: "సోయాబీన్",
      banana: "అరటి",
      onion: "ఉల్లిపాయ",
      groundnut: "వేరుశనగ",
      sunflower: "సూర్యకాంతి",
      ragi: "రాగి",
      jowar: "జొన్న",
      bajra: "సజ్జ",
      barley: "బార్లీ",
      garlic: "వెల్లుల్లి",
      ginger: "అల్లం",
      turmeric: "పసుపు",
      chili: "మిర్చి",
      tomato: "టమాట"
    },

    seasonOptions: {
      whole_year: "సంవత్సరం పొడవునా",
      kharif: "ఖరీఫ్",
      rabi: "రబీ",
      autumn: "శరదృతువు",
      summer: "వేసవి",
      winter: "శీతాకాలం"
    },

    stateOptions: {
      andhra_pradesh: "ఆంధ్రప్రదేశ్",
      assam: "అస్సాం",
      bihar: "బిహార్",
      chhattisgarh: "ఛత్తీస్‌గఢ్",
      gujarat: "గుజరాత్",
      haryana: "హర్యానా",
      karnataka: "కర్ణాటక",
      kerala: "కేరళ",
      madhya_pradesh: "మధ్యప్రదేశ్",
      maharashtra: "మహారాష్ట్ర",
      odisha: "ఒడిశా",
      punjab: "పంజాబ్",
      rajasthan: "రాజస్థాన్",
      tamil_nadu: "తమిళనాడు",
      telangana: "తెలంగాణ",
      uttar_pradesh: "ఉత్తరప్రదేశ్",
      west_bengal: "పశ్చిమ బెంగాల్"
    }
  },

  /* ================== TAMIL ================== */
  "ta-IN": {
    title: "பயிர் விளைச்சல் கணிப்பு",
    language: "மொழி",
    submit: "விளைச்சல் கணிக்கவும்",
    calculating: "கணக்கிடுகிறது...",
    resultTitle: "விளைச்சல் கணிப்பு முடிவு",
    predictedYield: "கணிக்கப்பட்ட விளைச்சல் (டன்/ஹெக்டேர்)",

    cropLabel: "பயிர்",
    seasonLabel: "பருவம்",
    stateLabel: "மாநிலம்",

    inputDescriptions: {
      Crop: "பயிரை தேர்வு செய்யவும்",
      Crop_Year: "1997 முதல் 2020 வரை",
      Season: "பருவத்தை தேர்வு செய்யவும்",
      State: "மாநிலத்தை தேர்வு செய்யவும்",
      Area: "சாகுபடி பரப்பளவு",
      Annual_Rainfall: "ஆண்டு மழை",
      Fertilizer: "உரம்",
      Pesticide: "பூச்சிக்கொல்லி"
    },numericLabels: {
  cropYear: "பயிர் ஆண்டு",
  area: "பரப்பளவு (ஹெக்டேர்)",
  rainfall: "ஆண்டு மழை (மிமீ)",
  fertilizer: "உரம் (கிலோ)",
  pesticide: "பூச்சிக்கொல்லி (கிலோ)",
  range: "வரம்பு"
}
,

    cropOptions: {
      rice: "நெல்",
      wheat: "கோதுமை",
      maize: "மக்காச்சோளம்",
      cotton: "பருத்தி",
      sugarcane: "கரும்பு",
      potato: "உருளைக்கிழங்கு",
      soyabean: "சோயாபீன்",
      banana: "வாழை",
      onion: "வெங்காயம்",
      groundnut: "நிலக்கடலை",
      sunflower: "சூரியகாந்தி",
      ragi: "ராகி",
      jowar: "சோளம்",
      bajra: "கம்பு",
      barley: "பார்லி",
      garlic: "பூண்டு",
      ginger: "இஞ்சி",
      turmeric: "மஞ்சள்",
      chili: "மிளகாய்",
      tomato: "தக்காளி"
    },

    seasonOptions: {
      whole_year: "முழு ஆண்டு",
      kharif: "கரீஃப்",
      rabi: "ரபி",
      autumn: "இலையுதிர்",
      summer: "கோடை",
      winter: "குளிர்காலம்"
    },

    stateOptions: {
      andhra_pradesh: "ஆந்திரப் பிரதேசம்",
      assam: "அசாம்",
      bihar: "பீகார்",
      chhattisgarh: "சத்தீஸ்கர்",
      gujarat: "குஜராத்",
      haryana: "ஹரியானா",
      karnataka: "கர்நாடகா",
      kerala: "கேரளா",
      madhya_pradesh: "மத்தியப் பிரதேசம்",
      maharashtra: "மகாராஷ்டிரா",
      odisha: "ஒடிசா",
      punjab: "பஞ்சாப்",
      rajasthan: "ராஜஸ்தான்",
      tamil_nadu: "தமிழ்நாடு",
      telangana: "తెలங்கானா",
      uttar_pradesh: "உத்தரப் பிரதேசம்",
      west_bengal: "மேற்கு வங்காளம்"
    }
  },

  /* ================== KANNADA ================== */
  "kn-IN": {
    title: "ಬೆಳೆ ಉತ್ಪಾದನಾ ಅಂದಾಜು",
    language: "ಭಾಷೆ",
    submit: "ಉತ್ಪಾದನೆ ಅಂದಾಜಿಸಿ",
    calculating: "ಅಂದಾಜು ಮಾಡುತ್ತಿದೆ...",
    resultTitle: "ಉತ್ಪಾದನಾ ಅಂದಾಜು ಫಲಿತಾಂಶ",
    predictedYield: "ಅಂದಾಜಿತ ಉತ್ಪಾದನೆ (ಟನ್/ಹೆಕ್ಟೇರ್)",

    cropLabel: "ಬೆಳೆ",
    seasonLabel: "ಋತು",
    stateLabel: "ರಾಜ್ಯ",

    inputDescriptions: {
      Crop: "ಬೆಳೆ ಆಯ್ಕೆಮಾಡಿ",
      Crop_Year: "1997 ರಿಂದ 2020ರ ನಡುವೆ",
      Season: "ಋತುವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      State: "ರಾಜ್ಯ ಆಯ್ಕೆಮಾಡಿ",
      Area: "ಬೆಳೆ ಪ್ರದೇಶ",
      Annual_Rainfall: "ವಾರ್ಷಿಕ ಮಳೆ",
      Fertilizer: "ರಸಗೊಬ್ಬರ",
      Pesticide: "ಕೀಟನಾಶಕ"
    },numericLabels: {
  cropYear: "ಬೆಳೆ ವರ್ಷ",
  area: "ಪ್ರದೇಶ (ಹೆಕ್ಟೇರ್)",
  rainfall: "ವಾರ್ಷಿಕ ಮಳೆ (ಮಿಮೀ)",
  fertilizer: "ರಸಗೊಬ್ಬರ (ಕಿಲೋಗ್ರಾಂ)",
  pesticide: "ಕೀಟನಾಶಕ (ಕಿಲೋಗ್ರಾಂ)",
  range: "ವ್ಯಾಪ್ತಿ"
}
,

    cropOptions: {
      rice: "ಅಕ್ಕಿ",
      wheat: "ಗೋಧಿ",
      maize: "ಮೆಕ್ಕೆಜೋಳ",
      cotton: "ಹತ್ತಿ",
      sugarcane: "ಕಬ್ಬು",
      potato: "ಆಲೂಗಡ್ಡೆ",
      soyabean: "ಸೋಯಾಬೀನ್",
      banana: "ಬಾಳೆಹಣ್ಣು",
      onion: "ಈರುಳ್ಳಿ",
      groundnut: "ಕಡಲೆಕಾಯಿ",
      sunflower: "ಸೂರ್ಯಕಾಂತಿ",
      ragi: "ರಾಗಿ",
      jowar: "ಜೋಳ",
      bajra: "ಸಜ್ಜೆ",
      barley: "ಬಾರ್ಲಿ",
      garlic: "ಬೆಳ್ಳುಳ್ಳಿ",
      ginger: "ಶುಂಠಿ",
      turmeric: "ಅರಿಶಿನ",
      chili: "ಮೆಣಸಿನಕಾಯಿ",
      tomato: "ಟೊಮೇಟೊ"
    },

    seasonOptions: {
      whole_year: "ಪೂರ್ಣ ವರ್ಷ",
      kharif: "ಖರೀಫ್",
      rabi: "ರಬಿ",
      autumn: "ಶರದ್",
      summer: "ಬೇಸಿಗೆ",
      winter: "ಚಳಿಗಾಲ"
    },

    stateOptions: {
      andhra_pradesh: "ಆಂಧ್ರ ಪ್ರದೇಶ",
      assam: "ಅಸ್ಸಾಂ",
      bihar: "ಬಿಹಾರ",
      chhattisgarh: "ಛತ್ತೀಸ್‌ಗಢ",
      gujarat: "ಗುಜರಾತ್",
      haryana: "ಹರಿಯಾಣ",
      karnataka: "ಕರ್ನಾಟಕ",
      kerala: "ಕೇರಳ",
      madhya_pradesh: "ಮಧ್ಯ ಪ್ರದೇಶ",
      maharashtra: "ಮಹಾರಾಷ್ಟ್ರ",
      odisha: "ಒಡಿಶಾ",
      punjab: "ಪಂಜಾಬ್",
      rajasthan: "ರಾಜಸ್ಥಾನ",
      tamil_nadu: "ತಮಿಳುನಾಡು",
      telangana: "ತೆಲಂಗಾಣ",
      uttar_pradesh: "ಉತ್ತರ ಪ್ರದೇಶ",
      west_bengal: "ಪಶ್ಚಿಮ ಬಂಗಾಳ"
    }
  }
};
/* ================== BACKEND VALUE MAP ================== */

const backendValueMap = {
  Crop: {
    rice: "Rice",
    wheat: "Wheat",
    maize: "Maize",
    cotton: "Cotton",
    sugarcane: "Sugarcane",
    potato: "Potato",
    soyabean: "Soyabean",
    banana: "Banana",
    onion: "Onion",
    groundnut: "Groundnut",
    sunflower: "Sunflower",
    ragi: "Ragi",
    jowar: "Jowar",
    bajra: "Bajra",
    barley: "Barley",
    garlic: "Garlic",
    ginger: "Ginger",
    turmeric: "Turmeric",
    chili: "Chili",
    tomato: "Tomato"
  },

  Season: {
    whole_year: "Whole Year",
    kharif: "Kharif",
    rabi: "Rabi",
    autumn: "Autumn",
    summer: "Summer",
    winter: "Winter"
  },

  State: {
    andhra_pradesh: "Andhra Pradesh",
    assam: "Assam",
    bihar: "Bihar",
    chhattisgarh: "Chhattisgarh",
    gujarat: "Gujarat",
    haryana: "Haryana",
    karnataka: "Karnataka",
    kerala: "Kerala",
    madhya_pradesh: "Madhya Pradesh",
    maharashtra: "Maharashtra",
    odisha: "Odisha",
    punjab: "Punjab",
    rajasthan: "Rajasthan",
    tamil_nadu: "Tamil Nadu",
    telangana: "Telangana",
    uttar_pradesh: "Uttar Pradesh",
    west_bengal: "West Bengal"
  }
};


/* ================== COMPONENT ================== */
const Yield = () => {
  const [language, setLanguage] = useState("en-US");
  const t = translations[language];
  const [speakingField, setSpeakingField] = useState(null);

  const [formData, setFormData] = useState({
    Crop: "",
    Crop_Year: "",
    Season: "",
    State: "",
    Area: "",
    Annual_Rainfall: "",
    Fertilizer: "",
    Pesticide: ""
  });

  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setPrediction(null);
    setError("");

    try {
      

      const payload = {
  ...formData,
  Crop: backendValueMap.Crop[formData.Crop],
  Season: backendValueMap.Season[formData.Season],
  State: backendValueMap.State[formData.State],

  Crop_Year: parseInt(formData.Crop_Year),
  Area: parseFloat(formData.Area),
  Annual_Rainfall: parseFloat(formData.Annual_Rainfall),
  Fertilizer: parseFloat(formData.Fertilizer),
  Pesticide: parseFloat(formData.Pesticide)
};

const res = await axios.post(
  "http://localhost:5050/yield_prediction",
  payload,
  { withCredentials: true }
);


      if (res.data.success) {
        setPrediction(res.data.predicted_yield);
      } else {
        setError(res.data.message || "Prediction failed");
      }
    } catch (err) {
      setError("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      {/* Language */}
      <div style={styles.langBox}>
        <label>
          {t.language}:
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            style={styles.select}
          >
            <option value="en-US">English</option>
            <option value="hi-IN">Hindi</option>
            <option value="te-IN">Telugu</option>
            <option value="ta-IN">Tamil</option>
            <option value="kn-IN">Kannada</option>
          </select>
        </label>
      </div>

      <h1 style={styles.header}>{t.title}</h1>

      <form onSubmit={handleSubmit} style={styles.form}>

<SelectField
  label={t.cropLabel}
  name="Crop"
  value={formData.Crop}
  options={t.cropOptions}
  onChange={handleChange}
  description={t.inputDescriptions.Crop}
  language={language}
  speakingField={speakingField}
  setSpeakingField={setSpeakingField}
/>

<SelectField
  label={t.seasonLabel}
  name="Season"
  value={formData.Season}
  options={t.seasonOptions}
  onChange={handleChange}
  description={t.inputDescriptions.Season}
  language={language}
  speakingField={speakingField}
  setSpeakingField={setSpeakingField}
/>

<SelectField
  label={t.stateLabel}
  name="State"
  value={formData.State}
  options={t.stateOptions}
  onChange={handleChange}
  description={t.inputDescriptions.State}
  language={language}
  speakingField={speakingField}
  setSpeakingField={setSpeakingField}
/>

       <NumericField
  label={t.numericLabels.cropYear}
  name="Crop_Year"
  min="1997"
  max="2020"
  hint="1997 – 2020"
  onChange={handleChange}
  description={t.inputDescriptions.Crop_Year}
  language={language}
  speakingField={speakingField}
  setSpeakingField={setSpeakingField}
/>


        

        <NumericField label={t.numericLabels.area}
 name="Area"
          min="0.5" max="50808100" step="0.1"
          hint="0.5 – 50,808,100"
          onChange={handleChange}
          
          description={t.inputDescriptions.Area}
          language={language}
          speakingField={speakingField}
          setSpeakingField={setSpeakingField}
        />

        <NumericField label={t.numericLabels.rainfall}
 name="Annual_Rainfall"
          min="301.3" max="6552.7" step="0.1"
          hint="301.3 – 6552.7"
          onChange={handleChange}
          description={t.inputDescriptions.Annual_Rainfall}
          language={language}
          speakingField={speakingField}
          setSpeakingField={setSpeakingField}
        />

        <NumericField label={t.numericLabels.fertilizer}
 name="Fertilizer"
          min="54.17" max="4835406877" step="0.01"
          hint="54.17 – 4,835,406,877"
          onChange={handleChange}
          description={t.inputDescriptions.Fertilizer}
          language={language}
          speakingField={speakingField}
          setSpeakingField={setSpeakingField}
        />

        <NumericField label={t.numericLabels.pesticide}
 name="Pesticide"
          min="0.09" max="15750511" step="0.01"
          hint="0.09 – 15,750,511"
          onChange={handleChange}
          description={t.inputDescriptions.Pesticide}
          language={language}
          speakingField={speakingField}
          setSpeakingField={setSpeakingField}
        />

        <button type="submit" style={styles.button}>
          {loading ? t.calculating : t.submit}
        </button>
      </form>

      {prediction !== null && (
        <div style={styles.resultCard}>
          <h2>{t.resultTitle}</h2>
          <p><strong>{t.predictedYield}:</strong> {prediction}</p>
        </div>
      )}

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
};

/* ================== OPTIONS ================== */

/* ================== REUSABLE FIELDS + SPEAKER ================== */
/* (same as your Fertilizer component – unchanged) */

const NumericField = ({ label, name, min, max, step="1", hint,
  onChange, description, language, speakingField, setSpeakingField }) => (
  <div style={styles.field}>
    <label>
      {label}
      <SpeakerIcon text={description} language={language}
        fieldName={name} speakingField={speakingField}
        setSpeakingField={setSpeakingField} />
    </label>
    <input type="number" name={name} min={min} max={max}
      step={step} onChange={onChange} required style={styles.input} />
    <span style={styles.range}>
  {translations[language].numericLabels.range}: {hint}
</span>

  </div>
);

const SelectField = ({
  label,
  name,
  options,
  value,
  onChange,
  description,
  language,
  speakingField,
  setSpeakingField
}) => {

  const handleChangeWithSpeech = (e) => {
    onChange(e);

    const selectedText = options[e.target.value];
    if (selectedText) {
      speak(
        `${label}. Selected ${selectedText}`,
        language,
        `${name}_selected`,
        speakingField,
        setSpeakingField
      );
    }
  };

  return (
    <div style={styles.field}>
      <label>
        {label}
        <SpeakerIcon
          text={description}
          language={language}
          fieldName={name}
          speakingField={speakingField}
          setSpeakingField={setSpeakingField}
        />
      </label>

      <select
        name={name}
        value={value}
        onChange={handleChangeWithSpeech}
        style={styles.input}
        required
      >
        <option value="">Select</option>
        {Object.entries(options).map(([key, text]) => (
          <option key={key} value={key}>
            {text}
          </option>
        ))}
      </select>
    </div>
  );
};


const speak = (text, language, fieldName, speakingField, setSpeakingField) => {
  if (!window.speechSynthesis) return;
  if (speakingField === fieldName) {
    window.speechSynthesis.cancel();
    setSpeakingField(null);
    return;
  }
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = language;
  u.rate = 0.9;
  u.onend = () => setSpeakingField(null);
  window.speechSynthesis.speak(u);
  setSpeakingField(fieldName);
};

const SpeakerIcon = ({ text, language, fieldName, speakingField, setSpeakingField }) => (
  <span onClick={() => speak(text, language, fieldName, speakingField, setSpeakingField)}
    style={{ cursor: "pointer", marginLeft: "8px" }}>
    {speakingField === fieldName ? "🔇" : "🔊"}
  </span>
);

/* ================== STYLES ================== */
const styles = {
  container: { maxWidth: "1000px", margin: "auto", padding: "20px" },
  header: { textAlign: "center", color: "#2c3e50" },
  langBox: { textAlign: "right", marginBottom: "10px" },
  form: { display: "grid", gap: "16px", background: "#f4f8f4", padding: "20px", borderRadius: "12px" },
  field: { display: "flex", flexDirection: "column" },
  input: { padding: "10px", borderRadius: "6px", border: "1px solid #ccc" },
  range: { fontSize: "12px", color: "#555", marginTop: "4px" },
  button: { padding: "12px", backgroundColor: "#27ae60", color: "#fff", border: "none", borderRadius: "8px", fontWeight: "bold" },
  select: { marginLeft: "8px" },
  resultCard: { marginTop: "25px", padding: "20px", backgroundColor: "#ecf9f1", borderRadius: "12px" }
};

export default Yield;
