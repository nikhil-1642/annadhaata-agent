import React, { useState } from "react";
import axios from "axios";


/* ================== TRANSLATIONS ================== */
const translations = {
  "en-US": {
    title: "Fertilizer Recommendation",
    language: "Language",
    crop: "Crop",
    cropOptions: {
      rice: "Rice",
      wheat: "Wheat",
      maize: "Maize",
      cotton: "Cotton",
      soybean: "Soybean",
      potato: "Potato",
      tomato: "Tomato",
      chili: "Chili",
      brinjal: "Brinjal",
      sugarcane: "Sugarcane"
    },
    soilType: "Soil Type",
    soilTypeOptions: {
      clay: "Clay",
      loam: "Loam",
      sandy: "Sandy",
      clay_loam: "Clay Loam",
      sandy_loam: "Sandy Loam",
      acidic: "Acidic"
    },
    soilPH: "Soil pH",
    nitrogen: "Nitrogen (kg/ha)",
    phosphorus: "Phosphorus (kg/ha)",
    potassium: "Potassium (kg/ha)",
    growthStage: "Growth Stage",
    growthStageOptions: {
      germination: "Germination",
      vegetative: "Vegetative",
      flowering: "Flowering",
      fruiting: "Fruiting",
      pod_formation: "Pod Formation",
      tuber_formation: "Tuber Formation",
      maturity: "Maturity"
    },
    season: "Season",
    seasonOptions: {
      kharif: "Kharif",
      rabi: "Rabi",
      summer: "Summer",
      all_season: "All Season",
      cool_season: "Cool Season"
    },
    region: "Region",
    regionOptions: {
      north: "North",
      south: "South",
      east: "East",
      west: "West",
      central: "Central",
      northeast: "North East"
    },
    temperature: "Temperature (°C)",
    humidity: "Humidity (%)",
    rainfall: "Rainfall (mm)",
    submit: "Get Recommendation",
    calculating: "Calculating...",
    result: {
      title: "Fertilizer Recommendation Result",
      recommendedFertilizer: "Recommended Fertilizer",
      fertilizerBreakup: "Fertilizer Breakup",
      recommendedQuantity: "Recommended Quantity",
      applicationTiming: "Application Timing",
      applicationMethod: "Application Method",
      farmerTip: "Farmer Tip"
    },

    resultValueMap: {
      fertilizers: {
        "Urea + DAP": "Urea + DAP",
        "Urea": "Urea",
        "DAP": "DAP",
        "MOP": "MOP"
      },
      fertilizerNames: {
        "Urea": "Urea",
        "DAP": "DAP",
        "MOP": "MOP"
      },
      applicationMethods: {
        "Broadcasting": "Broadcasting",
        "Basal Application": "Basal Application",
        "Fertigation": "Fertigation"
      },
      applicationTimings: {
        "Before sowing": "Before sowing",
        "At vegetative stage": "At vegetative stage",
        "Split doses": "Split doses"
      },
      farmerTips: {
        "Apply after irrigation": "Apply after irrigation",
        "Avoid excess nitrogen": "Avoid excess nitrogen",
        "Use split doses for better yield": "Use split doses for better yield"
      }
    },inputDescriptions: {
  crop: "Select the crop you are growing. Options: Rice, Wheat, Maize, Cotton, Soybean, Potato, Tomato, Chili, Brinjal, Sugarcane",
      soil_type: "Choose the type of soil in your field. Options: Clay, Loam, Sandy, Clay Loam, Sandy Loam, Acidic",
      soil_ph: "Soil pH shows how acidic or alkaline your soil is",
      nitrogen_level: "Nitrogen level in kilograms per hectare",
      phosphorus_level: "Phosphorus level in kilograms per hectare",
      potassium_level: "Potassium level in kilograms per hectare",
      growth_stage: "Current growth stage of the crop. Options: Germination, Vegetative, Flowering, Fruiting, Pod Formation, Tuber Formation, Maturity",
      season: "Select the current growing season. Options: Kharif, Rabi, Summer, All Season, Cool Season",
      region: "Select your geographical region. Options: North, South, East, West, Central, North East",
      temperature: "Average temperature in degree Celsius",
      humidity: "Average humidity percentage",
      rainfall: "Expected rainfall in millimeters"
}

  },

  "hi-IN": {
    title: "उर्वरक सिफारिश",
    language: "भाषा",
    crop: "फसल",
    cropOptions: {
      rice: "धान",
      wheat: "गेहूं",
      maize: "मक्का",
      cotton: "कपास",
      soybean: "सोयाबीन",
      potato: "आलू",
      tomato: "टमाटर",
      chili: "मिर्च",
      brinjal: "बैंगन",
      sugarcane: "गन्ना"
    },
    soilType: "मिट्टी का प्रकार",
    soilTypeOptions: {
      clay: "चिकनी मिट्टी",
      loam: "दोमट मिट्टी",
      sandy: "रेतीली मिट्टी",
      clay_loam: "चिकनी दोमट",
      sandy_loam: "रेतीली दोमट",
      acidic: "अम्लीय मिट्टी"
    },
    soilPH: "मिट्टी का pH",
    nitrogen: "नाइट्रोजन (किग्रा/हे)",
    phosphorus: "फॉस्फोरस (किग्रा/हे)",
    potassium: "पोटैशियम (किग्रा/हे)",
    growthStage: "विकास अवस्था",
    growthStageOptions: {
      germination: "अंकुरण",
      vegetative: "शाकीय अवस्था",
      flowering: "फूल आना",
      fruiting: "फल बनना",
      pod_formation: "फली बनना",
      tuber_formation: "कंद बनना",
      maturity: "परिपक्वता"
    },
    season: "मौसम",
    seasonOptions: {
      kharif: "खरीफ",
      rabi: "रबी",
      summer: "गर्मी",
      all_season: "सभी मौसम",
      cool_season: "ठंडा मौसम"
    },
    region: "क्षेत्र",
    regionOptions: {
      north: "उत्तर",
      south: "दक्षिण",
      east: "पूर्व",
      west: "पश्चिम",
      central: "मध्य",
      northeast: "उत्तर पूर्व"
    },
    temperature: "तापमान (°C)",
    humidity: "नमी (%)",
    rainfall: "वर्षा (मिमी)",
    submit: "सिफारिश प्राप्त करें",
    calculating: "गणना हो रही है...",
    result: {
      title: "उर्वरक सिफारिश परिणाम",
      recommendedFertilizer: "सिफारिश किया गया उर्वरक",
      fertilizerBreakup: "उर्वरक विवरण",
      recommendedQuantity: "अनुशंसित मात्रा",
      applicationTiming: "लगाने का समय",
      applicationMethod: "आवेदन विधि",
      farmerTip: "किसान सुझाव"
    },
    resultValueMap: {
      fertilizers: {
        "Urea + DAP": "यूरिया + डीएपी",
        "Urea": "यूरिया",
        "DAP": "डीएपी",
        "MOP": "एमओपी"
      },
      fertilizerNames: {
        "Urea": "यूरिया",
        "DAP": "डीएपी",
        "MOP": "एमओपी"
      },
      applicationMethods: {
        "Broadcasting": "छिड़काव",
        "Basal Application": "आधार प्रयोग",
        "Fertigation": "फर्टिगेशन"
      },
      applicationTimings: {
        "Before sowing": "बुवाई से पहले",
        "At vegetative stage": "शाकीय अवस्था में",
        "Split doses": "विभाजित मात्रा में"
      },
      farmerTips: {
        "Apply after irrigation": "सिंचाई के बाद प्रयोग करें",
        "Avoid excess nitrogen": "अधिक नाइट्रोजन से बचें",
        "Use split doses for better yield": "अधिक उत्पादन के लिए विभाजित मात्रा का प्रयोग करें"
      }
    },inputDescriptions: {
  crop: "आप कौन सी फसल उगा रहे हैं चुनें. विकल्प: धान, गेहूं, मक्का, कपास, सोयाबीन, आलू, टमाटर, मिर्च, बैंगन, गन्ना",
      soil_type: "अपने खेत की मिट्टी का प्रकार चुनें. विकल्प: चिकनी, दोमट, रेतीली, चिकनी दोमट, रेतीली दोमट, अम्लीय",
      soil_ph: "मिट्टी का pH यह बताता है कि मिट्टी अम्लीय है या क्षारीय",
      nitrogen_level: "नाइट्रोजन की मात्रा किलोग्राम प्रति हेक्टेयर",
      phosphorus_level: "फॉस्फोरस की मात्रा किलोग्राम प्रति हेक्टेयर",
      potassium_level: "पोटैशियम की मात्रा किलोग्राम प्रति हेक्टेयर",
      growth_stage: "फसल की वर्तमान अवस्था चुनें. विकल्प: अंकुरण, शाकीय, फूल, फल, फली, कंद, परिपक्वता",
      season: "फसल का मौसम चुनें. विकल्प: खरीफ, रबी, गर्मी",
      region: "अपना क्षेत्र चुनें. विकल्प: उत्तर, दक्षिण, पूर्व, पश्चिम, मध्य, उत्तर पूर्व",
      temperature: "औसत तापमान डिग्री सेल्सियस में",
      humidity: "नमी प्रतिशत में",
      rainfall: "अनुमानित वर्षा मिलीमीटर में"
}

  },

  "te-IN": {
    title: "ఎరువు సిఫార్సు",
    language: "భాష",
    crop: "పంట",
    cropOptions: {
      rice: "వరి",
      wheat: "గోధుమ",
      maize: "మొక్కజొన్న",
      cotton: "పత్తి",
      soybean: "సోయాబీన్",
      potato: "బంగాళదుంప",
      tomato: "టమాట",
      chili: "మిర్చి",
      brinjal: "వంకాయ",
      sugarcane: "చెరకు"
    },
    soilType: "నేల రకం",
    soilTypeOptions: {
      clay: "మట్టి నేల",
      loam: "లోమ్ నేల",
      sandy: "ఇసుక నేల",
      clay_loam: "మట్టి లోమ్ నేల",
      sandy_loam: "ఇసుక లోమ్ నేల",
      acidic: "ఆమ్ల నేల"
    },
    soilPH: "నేల pH",
    nitrogen: "నైట్రోజన్",
    phosphorus: "ఫాస్ఫరస్",
    potassium: "పొటాషియం",
    growthStage: "వృద్ధి దశ",
    growthStageOptions: {
      germination: "మొలకెత్తడం",
      vegetative: "ఆకు దశ",
      flowering: "పుష్ప దశ",
      fruiting: "ఫల దశ",
      pod_formation: "పొట్టు ఏర్పడటం",
      tuber_formation: "కంద దశ",
      maturity: "పక్వ దశ"
    },
    season: "ఋతువు",
    seasonOptions: {
      kharif: "ఖరీఫ్",
      rabi: "రబీ",
      summer: "వేసవి",
      all_season: "అన్ని ఋతువులు",
      cool_season: "చల్లని ఋతువు"
    },
    region: "ప్రాంతం",
    regionOptions: {
      north: "ఉత్తరం",
      south: "దక్షిణం",
      east: "తూర్పు",
      west: "పడమర",
      central: "మధ్య",
      northeast: "ఈశాన్యం"
    },
    temperature: "ఉష్ణోగ్రత",
    humidity: "ఆర్ద్రత",
    rainfall: "వర్షపాతం",
    submit: "సిఫార్సు పొందండి",
    calculating: "లెక్కిస్తోంది...",
    result: {
      title: "ఎరువు సిఫార్సు ఫలితం",
      recommendedFertilizer: "సిఫార్సు చేసిన ఎరువు",
      fertilizerBreakup: "ఎరువుల వివరాలు",
      recommendedQuantity: "సిఫార్సు చేసిన పరిమాణం",
      applicationTiming: "వాడే సమయం",
      applicationMethod: "వాడే విధానం",
      farmerTip: "రైతు సలహా"
    },resultValueMap: {
  fertilizers: {
    "Urea + DAP": "యూరియా + డిఎపీ",
    "Urea": "యూరియా",
    "DAP": "డిఎపీ",
    "MOP": "ఎంఓపీ"
  },
  fertilizerNames: {
    "Urea": "యూరియా",
    "DAP": "డిఎపీ",
    "MOP": "ఎంఓపీ"
  },
  applicationMethods: {
    "Broadcasting": "చల్లడం విధానం",
    "Basal Application": "మూలంలో వాడకం",
    "Fertigation": "ఫెర్టిగేషన్"
  },
  applicationTimings: {
    "Before sowing": "విత్తే ముందు",
    "At vegetative stage": "ఆకు దశలో",
    "Split doses": "విభజిత మోతాదులుగా"
  },
  farmerTips: {
    "Apply after irrigation": "నీటిపారుదల తర్వాత వాడండి",
    "Avoid excess nitrogen": "అధిక నైట్రోజన్‌ను నివారించండి",
    "Use split doses for better yield": "మంచి దిగుబడి కోసం విడతలుగా వాడండి"
  }
},inputDescriptions: {
  crop: "మీరు పండిస్తున్న పంటను ఎంచుకోండి. ఎంపికలు: వరి, గోధుమ, మొక్కజొన్న, పత్తి, సోయాబీన్, బంగాళదుంప, టమాట, మిర్చి, వంకాయ, చెరకు",
      soil_type: "మీ నేల రకాన్ని ఎంచుకోండి. ఎంపికలు: మట్టి, లోమ్, ఇసుక, మట్టి లోమ్, ఇసుక లోమ్, ఆమ్ల నేల",
      soil_ph: "నేల pH నేల ఆమ్లత లేదా క్షారతను చూపిస్తుంది",
      nitrogen_level: "నైట్రోజన్ మోతాదు కిలోగ్రాములు प्रति హెక్టార్",
      phosphorus_level: "ఫాస్ఫరస్ మోతాదు కిలోగ్రాములు प्रति హెక్టార్",
      potassium_level: "పొటాషియం మోతాదు కిలోగ్రాములు प्रति హెక్టార్",
      growth_stage: "పంట వృద్ధి దశను ఎంచుకోండి",
      season: "ఋతువును ఎంచుకోండి",
      region: "ప్రాంతాన్ని ఎంచుకోండి",
      temperature: "సగటు ఉష్ణోగ్రత సెల్సియస్‌లో",
      humidity: "ఆర్ద్రత శాతం",
      rainfall: "అంచనా వర్షపాతం మిల్లీమీటర్లలో"
}


  },

  "ta-IN": {
    title: "உர பரிந்துரை",
    language: "மொழி",
    crop: "பயிர்",
    cropOptions: {
      rice: "நெல்",
      wheat: "கோதுமை",
      maize: "மக்காச்சோளம்",
      cotton: "பருத்தி",
      soybean: "சோயாபீன்",
      potato: "உருளைக்கிழங்கு",
      tomato: "தக்காளி",
      chili: "மிளகாய்",
      brinjal: "கத்திரிக்காய்",
      sugarcane: "கரும்பு"
    },
    soilType: "மண் வகை",
    soilTypeOptions: {
      clay: "களிமண்",
      loam: "இலேம் மண்",
      sandy: "மணல் மண்",
      clay_loam: "களி இலேம்",
      sandy_loam: "மணல் இலேம்",
      acidic: "அமில மண்"
    },
    soilPH: "மண் pH",
    nitrogen: "நைட்ரஜன்",
    phosphorus: "பாஸ்பரஸ்",
    potassium: "பொட்டாசியம்",
    growthStage: "வளர்ச்சி நிலை",
    growthStageOptions: {
      germination: "முளைப்பு",
      vegetative: "இலை வளர்ச்சி",
      flowering: "மலர்ச்சி",
      fruiting: "கனி உருவாகுதல்",
      pod_formation: "காய் உருவாகுதல்",
      tuber_formation: "கிழங்கு உருவாகுதல்",
      maturity: "முதிர்ச்சி"
    },
    season: "பருவம்",
    seasonOptions: {
      kharif: "காரிஃப்",
      rabi: "ரபி",
      summer: "கோடை",
      all_season: "அனைத்து பருவம்",
      cool_season: "குளிர் பருவம்"
    },
    region: "பகுதி",
    regionOptions: {
      north: "வடக்கு",
      south: "தெற்கு",
      east: "கிழக்கு",
      west: "மேற்கு",
      central: "மத்திய",
      northeast: "வடகிழக்கு"
    },
    temperature: "வெப்பநிலை",
    humidity: "ஈரப்பதம்",
    rainfall: "மழை",
    submit: "பரிந்துரை பெறவும்",
    calculating: "கணக்கிடுகிறது...",
    result: {
      title: "உர பரிந்துரை முடிவு",
      recommendedFertilizer: "பரிந்துரைக்கப்பட்ட உரம்",
      fertilizerBreakup: "உர விவரம்",
      recommendedQuantity: "பரிந்துரைக்கப்பட்ட அளவு",
      applicationTiming: "பயன்பாட்டு நேரம்",
      applicationMethod: "பயன்பாட்டு முறை",
      farmerTip: "விவசாயி அறிவுரை"
    },resultValueMap: {
  fertilizers: {
    "Urea + DAP": "யூரியா + டிஏபி",
    "Urea": "யூரியா",
    "DAP": "டிஏபி",
    "MOP": "எம்ஓபி"
  },
  fertilizerNames: {
    "Urea": "யூரியா",
    "DAP": "டிஏபி",
    "MOP": "எம்ஓபி"
  },
  applicationMethods: {
    "Broadcasting": "பரவல் முறை",
    "Basal Application": "அடிப்படை பயன்பாடு",
    "Fertigation": "ஃபெர்டிகேஷன்"
  },
  applicationTimings: {
    "Before sowing": "விதைப்பதற்கு முன்",
    "At vegetative stage": "இலை வளர்ச்சி நிலையில்",
    "Split doses": "பிரிக்கப்பட்ட அளவுகளில்"
  },
  farmerTips: {
    "Apply after irrigation": "பாசனத்திற்கு பிறகு பயன்படுத்தவும்",
    "Avoid excess nitrogen": "அதிக நைட்ரஜனை தவிர்க்கவும்",
    "Use split doses for better yield": "சிறந்த விளைச்சலுக்கு பிரித்து பயன்படுத்தவும்"
  }
},inputDescriptions: {
  crop: "நீங்கள் பயிரிடும் பயிரை தேர்வு செய்யவும். தேர்வுகள்: நெல், கோதுமை, மக்காச்சோளம், பருத்தி, சோயாபீன், உருளைக்கிழங்கு, தக்காளி, மிளகாய், கத்திரிக்காய், கரும்பு",
      soil_type: "மண் வகையை தேர்வு செய்யவும். தேர்வுகள்: களிமண், இலேம், மணல், களி இலேம், மணல் இலேம், அமில மண்",
      soil_ph: "மண் pH அமிலமா அல்லது காரமா என்பதை காட்டுகிறது",
      nitrogen_level: "நைட்ரஜன் அளவு ஹெக்டேருக்கு கிலோ",
      phosphorus_level: "பாஸ்பரஸ் அளவு ஹெக்டேருக்கு கிலோ",
      potassium_level: "பொட்டாசியம் அளவு ஹெக்டேருக்கு கிலோ",
      growth_stage: "பயிரின் வளர்ச்சி நிலையை தேர்வு செய்யவும்",
      season: "பருவத்தை தேர்வு செய்யவும்",
      region: "பகுதியை தேர்வு செய்யவும்",
      temperature: "சராசரி வெப்பநிலை செல்சியஸில்",
      humidity: "ஈரப்பதம் சதவீதம்",
      rainfall: "எதிர்பார்க்கப்படும் மழையளவு மில்லிமீட்டரில்"
}


  },

  "kn-IN": {
    title: "ರಸಗೊಬ್ಬರ ಶಿಫಾರಸು",
    language: "ಭಾಷೆ",
    crop: "ಬೆಳೆ",
    cropOptions: {
      rice: "ಅಕ್ಕಿ",
      wheat: "ಗೋಧಿ",
      maize: "ಜೋಳ",
      cotton: "ಹತ್ತಿ",
      soybean: "ಸೋಯಾಬೀನ್",
      potato: "ಆಲೂಗಡ್ಡೆ",
      tomato: "ಟೊಮೆಟೊ",
      chili: "ಮೆಣಸಿನಕಾಯಿ",
      brinjal: "ಬದನೆಕಾಯಿ",
      sugarcane: "ಕಬ್ಬು"
    },
    soilType: "ಮಣ್ಣಿನ ವಿಧ",
    soilTypeOptions: {
      clay: "ಮಣ್ಣು",
      loam: "ಲೋಮ್ ಮಣ್ಣು",
      sandy: "ಮರಳು ಮಣ್ಣು",
      clay_loam: "ಮಣ್ಣು ಲೋಮ್",
      sandy_loam: "ಮರಳು ಲೋಮ್",
      acidic: "ಆಮ್ಲೀಯ ಮಣ್ಣು"
    },
    soilPH: "ಮಣ್ಣಿನ pH",
    nitrogen: "ನೈಟ್ರೋಜನ್",
    phosphorus: "ಫಾಸ್ಫರಸ್",
    potassium: "ಪೊಟ್ಯಾಸಿಯಂ",
    growthStage: "ಬೆಳವಣಿಗೆ ಹಂತ",
    growthStageOptions: {
      germination: "ಮೊಳಕೆ",
      vegetative: "ಸಸ್ಯ ಹಂತ",
      flowering: "ಹೂ ಹಂತ",
      fruiting: "ಹಣ್ಣು ಹಂತ",
      pod_formation: "ಕೊಪ್ಪೆ ಹಂತ",
      tuber_formation: "ಕಂದ ಹಂತ",
      maturity: "ಪಕ್ವ ಹಂತ"
    },
    season: "ಋತು",
    seasonOptions: {
      kharif: "ಖರೀಫ್",
      rabi: "ರಬಿ",
      summer: "ಬೆಸಿಗೆ",
      all_season: "ಎಲ್ಲಾ ಋತು",
      cool_season: "ಚಳಿ ಋತು"
    },
    region: "ಪ್ರದೇಶ",
    regionOptions: {
      north: "ಉತ್ತರ",
      south: "ದಕ್ಷಿಣ",
      east: "ಪೂರ್ವ",
      west: "ಪಶ್ಚಿಮ",
      central: "ಮಧ್ಯ",
      northeast: "ಉತ್ತರ ಪೂರ್ವ"
    },
    temperature: "ತಾಪಮಾನ",
    humidity: "ಆದ್ರತೆ",
    rainfall: "ಮಳೆ",
    submit: "ಶಿಫಾರಸು ಪಡೆಯಿರಿ",
    calculating: "ಲೆಕ್ಕ ಹಾಕುತ್ತಿದೆ...",
    result: {
      title: "ರಸಗೊಬ್ಬರ ಶಿಫಾರಸು ಫಲಿತಾಂಶ",
      recommendedFertilizer: "ಶಿಫಾರಸು ಮಾಡಿದ ರಸಗೊಬ್ಬರ",
      fertilizerBreakup: "ರಸಗೊಬ್ಬರ ವಿವರ",
      recommendedQuantity: "ಶಿಫಾರಸು ಮಾಡಿದ ಪ್ರಮಾಣ",
      applicationTiming: "ಬಳಕೆಯ ಸಮಯ",
      applicationMethod: "ಬಳಕೆಯ ವಿಧಾನ",
      farmerTip: "ರೈತ ಸಲಹೆ"
    },resultValueMap: {
  fertilizers: {
    "Urea + DAP": "ಯೂರಿಯಾ + ಡಿಎಪಿ",
    "Urea": "ಯೂರಿಯಾ",
    "DAP": "ಡಿಎಪಿ",
    "MOP": "ಎಂಒಪಿ"
  },
  fertilizerNames: {
    "Urea": "ಯೂರಿಯಾ",
    "DAP": "ಡಿಎಪಿ",
    "MOP": "ಎಂಒಪಿ"
  },
  applicationMethods: {
    "Broadcasting": "ಚದುರಿಸುವ ವಿಧಾನ",
    "Basal Application": "ಮೂಲ ಅನ್ವಯ",
    "Fertigation": "ಫರ್ಟಿಗೇಶನ್"
  },
  applicationTimings: {
    "Before sowing": "ಬಿತ್ತನೆಯ ಮೊದಲು",
    "At vegetative stage": "ಸಸ್ಯ ಹಂತದಲ್ಲಿ",
    "Split doses": "ವಿಭಜಿತ ಪ್ರಮಾಣದಲ್ಲಿ"
  },
  farmerTips: {
    "Apply after irrigation": "ನೀರಾವರಿ ನಂತರ ಬಳಸಿ",
    "Avoid excess nitrogen": "ಅತಿಯಾದ ನೈಟ್ರೋಜನ್ ತಪ್ಪಿಸಿ",
    "Use split doses for better yield": "ಉತ್ತಮ ಫಲಿತಾಂಶಕ್ಕಾಗಿ ವಿಭಜಿತ ಪ್ರಮಾಣ ಬಳಸಿ"
  }
},inputDescriptions: {
   crop: "ನೀವು ಬೆಳೆಯುತ್ತಿರುವ ಬೆಳೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ. ಆಯ್ಕೆಗಳು: ಅಕ್ಕಿ, ಗೋಧಿ, ಜೋಳ, ಹತ್ತಿ, ಸೋಯಾಬೀನ್, ಆಲೂಗಡ್ಡೆ, ಟೊಮೆಟೊ, ಮೆಣಸಿನಕಾಯಿ, ಬದನೆಕಾಯಿ, ಕಬ್ಬು",
      soil_type: "ಮಣ್ಣಿನ ಪ್ರಕಾರವನ್ನು ಆಯ್ಕೆಮಾಡಿ. ಆಯ್ಕೆಗಳು: ಮಣ್ಣು, ಲೋಮ್, ಮರಳು, ಮಣ್ಣು ಲೋಮ್, ಮರಳು ಲೋಮ್, ಆಮ್ಲೀಯ",
      soil_ph: "ಮಣ್ಣಿನ pH ಮಣ್ಣು ಆಮ್ಲೀಯವೇ ಅಥವಾ ಕ್ಷಾರೀಯವೇ ಎಂದು ತೋರಿಸುತ್ತದೆ",
      nitrogen_level: "ನೈಟ್ರೋಜನ್ ಪ್ರಮಾಣ ಕಿಲೋಗ್ರಾಂ प्रति ಹೆಕ್ಟೇರ್",
      phosphorus_level: "ಫಾಸ್ಫರಸ್ ಪ್ರಮಾಣ ಕಿಲೋಗ್ರಾಂ प्रति ಹೆಕ್ಟೇರ್",
      potassium_level: "ಪೊಟ್ಯಾಸಿಯಂ ಪ್ರಮಾಣ ಕಿಲೋಗ್ರಾಂ प्रति ಹೆಕ್ಟೇರ್",
      growth_stage: "ಬೆಳೆಯ ಬೆಳವಣಿಗೆ ಹಂತ ಆಯ್ಕೆಮಾಡಿ",
      season: "ಋತುವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      region: "ಪ್ರದೇಶವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      temperature: "ಸರಾಸರಿ ತಾಪಮಾನ ಸೆಲ್ಸಿಯಸ್‌ನಲ್ಲಿ",
      humidity: "ಆದ್ರತೆ ಶೇಕಡಾವಾರು",
      rainfall: "ಅಂದಾಜು ಮಳೆಯ ಪ್ರಮಾಣ ಮಿಲ್ಲೀಮೀಟರ್‌ನಲ್ಲಿ"
}


  }
};


/* ================== COMPONENT ================== */
const Fertilizer = () => {
  const [language, setLanguage] = useState("en-US");
  const t = translations[language];
  const [speakingField, setSpeakingField] = useState(null);

  const [formData, setFormData] = useState({
    crop: "",
    soil_type: "",
    soil_ph: "",
    nitrogen_level: "",
    phosphorus_level: "",
    potassium_level: "",
    growth_stage: "",
    season: "",
    region: "",
    temperature: "",
    humidity: "",
    rainfall: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [fertilizerResult, setFertilizerResult] = useState(null);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setError(null);
  setFertilizerResult(null);

  try {
    const payload = {
      ...formData,
      soil_ph: parseFloat(formData.soil_ph),
      nitrogen_level: parseFloat(formData.nitrogen_level),
      phosphorus_level: parseFloat(formData.phosphorus_level),
      potassium_level: parseFloat(formData.potassium_level),
      temperature: parseFloat(formData.temperature),
      humidity: parseFloat(formData.humidity),
      rainfall: parseFloat(formData.rainfall)
    };

    const res = await axios.post(
      "http://localhost:5050/fertilizer_recommendation",
      payload,
      { withCredentials: true }
    );

    const result = res.data;

// translate only free-text fields
result.recommended_quantity = await translateText(
  result.recommended_quantity,
  language
);

result.farmer_tip = await translateText(
  result.farmer_tip,
  language
);

result.application_method = await translateText(
  result.application_method,
  language
);

result.application_timing = await translateText(
  result.application_timing,
  language
);
// Translate free-text fertilizer recommendation
result.recommended_fertilizer = await translateText(
  result.recommended_fertilizer,
  language
);


setFertilizerResult(result);

  } catch (err) {
    setError(
      err.response?.data?.message || "Request failed"
    );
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
        {/* Crop */}
        {/* Crop */}
<SelectField
  label={t.crop}
  name="crop"
  options={t.cropOptions}
  onChange={handleChange}
  description={t.inputDescriptions.crop}
  language={language}
speakingField={speakingField}
setSpeakingField={setSpeakingField}

/>


{/* Soil Type */}
<SelectField
  label={t.soilType}
  name="soil_type"
  options={t.soilTypeOptions}
  onChange={handleChange}
  description={t.inputDescriptions.soil_type}
  language={language}
 speakingField={speakingField}
setSpeakingField={setSpeakingField}

/>


        {/* Soil pH */}
        <NumericField
  label={t.soilPH}
  name="soil_ph"
  min="3.5"
  max="9"
  step="0.1"
  hint="3.5 – 9.0"
  onChange={handleChange}
  description={t.inputDescriptions.soil_ph}
  language={language}
    speakingField={speakingField}
  setSpeakingField={setSpeakingField}
/>


        <NumericField
  label={t.nitrogen}
  name="nitrogen_level"
  min="0"
  max="200"
  hint="0 – 200 kg/ha"
  onChange={handleChange}
  description={t.inputDescriptions.nitrogen_level}
  language={language}
    speakingField={speakingField}
  setSpeakingField={setSpeakingField}
/>

      <NumericField
  label={t.phosphorus}
  name="phosphorus_level"
  min="0"
  max="150"
  hint="0 – 150 kg/ha"
  onChange={handleChange}
  description={t.inputDescriptions.phosphorus_level}
  language={language}
    speakingField={speakingField}
  setSpeakingField={setSpeakingField}
/>

       <NumericField
  label={t.potassium}
  name="potassium_level"
  min="0"
  max="200"
  hint="0 – 200 kg/ha"
  onChange={handleChange}
  description={t.inputDescriptions.potassium_level}
  language={language}
    speakingField={speakingField}
  setSpeakingField={setSpeakingField}
/>


        
<SelectField
  label={t.growthStage}
  name="growth_stage"
  options={t.growthStageOptions}
  onChange={handleChange}
  description={t.inputDescriptions.growth_stage}
  language={language}
 speakingField={speakingField}
setSpeakingField={setSpeakingField}

/>

<SelectField
  label={t.season}
  name="season"
  options={t.seasonOptions}
  onChange={handleChange}
  description={t.inputDescriptions.season}
  language={language}
  speakingField={speakingField}
setSpeakingField={setSpeakingField}

/>

<SelectField
  label={t.region}
  name="region"
  options={t.regionOptions}
  onChange={handleChange}
  description={t.inputDescriptions.region}
  language={language}
 speakingField={speakingField}
setSpeakingField={setSpeakingField}

/>



        <NumericField
  label={t.temperature}
  name="temperature"
  min="0"
  max="50"
  hint="0 – 50 °C"
  onChange={handleChange}
  description={t.inputDescriptions.temperature}
  language={language}
   speakingField={speakingField}
  setSpeakingField={setSpeakingField}
/>

        <NumericField
  label={t.humidity}
  name="humidity"
  min="0"
  max="100"
  hint="0 – 100 %"
  onChange={handleChange}
  description={t.inputDescriptions.humidity}
  language={language}
    speakingField={speakingField}
  setSpeakingField={setSpeakingField}
/>

        <NumericField
  label={t.rainfall}
  name="rainfall"
  min="0"
  max="500"
  hint="0 – 500 mm"
  onChange={handleChange}
  description={t.inputDescriptions.rainfall}
  language={language}
  speakingField={speakingField}
  setSpeakingField={setSpeakingField}
/>


        <button style={styles.button} type="submit">
          {loading ? t.calculating : t.submit}
        </button>
      </form>
{fertilizerResult && fertilizerResult.success && (
  <div style={styles.resultCard}>
    <h2>{t.result.title}</h2>

  
    <div>
      <strong>{t.result.fertilizerBreakup}:</strong>
     <ul>
  {Object.entries(fertilizerResult.fertilizer_breakup).map(
    ([fertilizer, qty]) => (
      <li key={fertilizer}>
        {translateValue(
          t.resultValueMap.fertilizerNames,
          fertilizer
        )}: {qty}
      </li>
    )
  )}
</ul>

    </div>
<p>
  <strong>{t.result.recommendedQuantity}:</strong>{" "}
  {fertilizerResult.recommended_quantity}
</p>

    <p>
  <strong>{t.result.farmerTip}:</strong>{" "}
  {translateValue(
    t.resultValueMap.farmerTips,
    fertilizerResult.farmer_tip
  )}
</p>


   <p>
  <strong>{t.result.applicationTiming}:</strong>{" "}
  {translateValue(
    t.resultValueMap.applicationTimings,
    fertilizerResult.application_timing
  )}
</p>


    <p>
  <strong>{t.result.applicationMethod}:</strong>{" "}
  {translateValue(
    t.resultValueMap.applicationMethods,
    fertilizerResult.application_method
  )}
</p>


    <p>
  <strong>{t.result.recommendedFertilizer}:</strong>{" "}
  {translateValue(
    t.resultValueMap.fertilizers,
    fertilizerResult.recommended_fertilizer
  )}
</p>

  </div>
)}


      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
    
  );
};

/* ================== REUSABLE FIELDS ================== */
const NumericField = ({
  label, name, min, max, step="1",
  hint, onChange, description, language,
  speakingField, setSpeakingField
}) => (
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

    <input
      type="number"
      name={name}
      min={min}
      max={max}
      step={step}
      onChange={onChange}
      required
      style={styles.input}
    />

    <span style={styles.range}>Range: {hint}</span>
  </div>
);




const normalize = (text) =>
  text
    ?.toLowerCase()
    .replace(/\(.*?\)/g, "")   // remove brackets
    .replace(/method/g, "")    // remove word "method"
    .replace(/use/g, "")       // remove "use"
    .replace(/apply/g, "")     // remove "apply"
    .replace(/\.$/, "")        // remove dot
    .trim();


const translateValue = (map, value) => {
  if (!map || !value) return value;

  const normalizedValue = normalize(value);

  for (const key in map) {
    if (normalizedValue.includes(normalize(key))) {
      return map[key];
    }
  }

  return value;
};
const speak = (text, language, fieldName, speakingField, setSpeakingField) => {
  if (!window.speechSynthesis || !text) return;

  // If same field clicked → stop
  if (speakingField === fieldName) {
    window.speechSynthesis.cancel();
    setSpeakingField(null);
    return;
  }

  // Stop any previous speech
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = language;
  utterance.rate = 0.9;

  utterance.onend = () => {
    setSpeakingField(null);
  };

  window.speechSynthesis.speak(utterance);
  setSpeakingField(fieldName);
};



const SpeakerIcon = ({
  text,
  language,
  fieldName,
  speakingField,
  setSpeakingField
}) => {
  const isActive = speakingField === fieldName;

  return (
    <span
      onClick={() =>
        speak(text, language, fieldName, speakingField, setSpeakingField)
      }
      style={{
        cursor: "pointer",
        marginLeft: "8px",
        fontSize: "18px"
      }}
      title={isActive ? "Stop" : "Listen"}
    >
      {isActive ? "🔇" : "🔊"}
    </span>
  );
};
const translateText = async (text, language) => {
  if (!text || language === "en-US") return text;

  try {
    const res = await axios.post(
      "http://localhost:5050/translate",
      {
        text,
        dest: language.split("-")[0] // "hi-IN" → "hi"
      }
    );

    return res.data.translated_text || text;
  } catch (err) {
    console.error("Translation failed:", err);
    return text;
  }
};



const SelectField = ({
  label, name, options, onChange,
  description, language,
  speakingField, setSpeakingField
}) => (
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

    <select name={name} onChange={onChange} required style={styles.input}>
      <option value="">Select</option>
      {Object.entries(options).map(([value, display]) => (
        <option key={value} value={value}>{display}</option>
      ))}
    </select>
  </div>
);




/* ================== STYLES ================== */
const styles = {
  container: { maxWidth: "1000px", margin: "auto", padding: "20px" },
  header: { textAlign: "center", color: "#2c3e50" },
  langBox: { textAlign: "right", marginBottom: "10px" },
  form: { display: "grid", gap: "16px", background: "#f4f8f4", padding: "20px", borderRadius: "12px" },
  field: { display: "flex", flexDirection: "column" },
  input: { padding: "10px", borderRadius: "6px", border: "1px solid #ccc" },
  range: { fontSize: "12px", color: "#555", marginTop: "4px", background: "#eef6ee", padding: "4px 8px", borderRadius: "6px", width: "fit-content" },
  button: { padding: "12px", backgroundColor: "#27ae60", color: "#fff", border: "none", borderRadius: "8px", fontWeight: "bold", cursor: "pointer" },
  select: { marginLeft: "8px", padding: "4px" },
  resultCard: {
  marginTop: "25px",
  padding: "20px",
  backgroundColor: "#ecf9f1",
  borderRadius: "12px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  lineHeight: "1.6"
}

};

export default Fertilizer;
