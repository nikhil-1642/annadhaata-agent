import React, { useState } from "react";

function AgricultureChatbot() {
  const [input, setInput] = useState("");
  const [chat, setChat] = useState([]);
  const [selectedLang, setSelectedLang] = useState("en-US");

  // Language mapping
  const langMap = {
    "en-US": "en",
    "hi-IN": "hi",
    "te-IN": "te",
    "ta-IN": "ta",
    "kn-IN": "kn",
  };

  // 🔁 Translate using Flask API
  const translateText = async (text, destLang) => {
    try {
      const res = await fetch("http://localhost:5050/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, dest: destLang }),
      });
      const data = await res.json();
      return data.translated_text || text;
    } catch {
      return text;
    }
  };

  // 🔊 Speak text aloud
  const speakText = (text) => {
    if (!window.speechSynthesis) return;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = selectedLang;
    utterance.rate = 0.9; // slower = farmer friendly
    utterance.pitch = 1;

    window.speechSynthesis.cancel(); // stop previous speech
    window.speechSynthesis.speak(utterance);
  };

  // ⏸ Stop / pause speech
  const stopSpeech = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  };

  const sendMessage = async () => {
    if (!input.trim()) return;

    setChat((prev) => [...prev, { sender: "user", text: input }]);

    try {
      const res = await fetch("http://localhost:5050/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: input }),
      });

      const data = await res.json();
      let botReply = data.response;

      const targetLang = langMap[selectedLang];
      if (targetLang !== "en") {
        botReply = await translateText(botReply, targetLang);
      }

      setChat((prev) => [...prev, { sender: "bot", text: botReply }]);

      // 🔊 Speak bot reply
      speakText(botReply);
    } catch {
      setChat((prev) => [
        ...prev,
        { sender: "bot", text: "Error connecting to server" },
      ]);
    }

    setInput("");
  };

  // 🎤 Voice input
  const startVoiceInput = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice input not supported on this browser");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = selectedLang;
    recognition.interimResults = false;
    recognition.continuous = false;

    recognition.start();

    recognition.onresult = (event) => {
      const spokenText = event.results[0][0].transcript;
      setInput(spokenText);

      setTimeout(() => {
        sendMessage();
      }, 400);
    };
  };

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "auto",
        padding: "10px",
        fontFamily: "Arial",
      }}
    >
      <h2 style={{ textAlign: "center" }}>🌾 Agriculture Chatbot</h2>

      {/* Language Selector */}
      <select
        value={selectedLang}
        onChange={(e) => setSelectedLang(e.target.value)}
        style={{ width: "100%", padding: "10px", fontSize: "16px" }}
      >
        <option value="en-US">English</option>
        <option value="hi-IN">हिन्दी (Hindi)</option>
        <option value="te-IN">తెలుగు (Telugu)</option>
        <option value="ta-IN">தமிழ் (Tamil)</option>
        <option value="kn-IN">ಕನ್ನಡ (Kannada)</option>
      </select>

      {/* Chat Box */}
      <div
        style={{
          border: "1px solid gray",
          padding: "10px",
          height: "300px",
          overflowY: "scroll",
          marginTop: "10px",
          background: "#f9f9f9",
        }}
      >
        {chat.map((msg, idx) => (
          <div
            key={idx}
            style={{
              textAlign: msg.sender === "user" ? "right" : "left",
              marginBottom: "8px",
              fontSize: "16px",
            }}
          >
            <b>{msg.sender}:</b> {msg.text}
          </div>
        ))}
      </div>

      {/* Input */}
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Ask your farming question..."
        style={{
          width: "100%",
          padding: "12px",
          fontSize: "16px",
          marginTop: "10px",
        }}
      />

      {/* Buttons */}
      <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
        <button
          onClick={sendMessage}
          style={{
            flex: 1,
            padding: "12px",
            fontSize: "16px",
            backgroundColor: "#4CAF50",
            color: "white",
            border: "none",
            borderRadius: "5px",
          }}
        >
          Send
        </button>

        <button
          onClick={startVoiceInput}
          style={{
            flex: 1,
            padding: "12px",
            fontSize: "16px",
            backgroundColor: "#2196F3",
            color: "white",
            border: "none",
            borderRadius: "5px",
          }}
        >
          🎤 Speak
        </button>

        <button
          onClick={stopSpeech}
          style={{
            flex: 1,
            padding: "12px",
            fontSize: "16px",
            backgroundColor: "#f44336",
            color: "white",
            border: "none",
            borderRadius: "5px",
          }}
        >
          ⏸ Stop
        </button>
      </div>
    </div>
  );
}

export default AgricultureChatbot;
