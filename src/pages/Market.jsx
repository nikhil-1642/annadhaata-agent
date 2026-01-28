import React, { useEffect, useState } from "react";
import axios from "axios";

const languages = [
  { code: "en", label: "English" },
  { code: "hi", label: "Hindi" },
  { code: "te", label: "Telugu" },
  { code: "ta", label: "Tamil" },
  { code: "kn", label: "Kannada" }
];

const defaultLabels = {
  title: "Top 20 Crops – Market Prices",
  selectLanguage: "Select Language",
  filterTitle: "Filter Crop Prices",
  selectCrop: "Select Crop",
  selectState: "Select State",
  selectMarket: "Select Market",
  search: "Search",
  crop: "Crop",
  market: "Market",
  state: "State",
  date: "Date",
  price: "Modal Price (₹)",
  noData: "No data available"
};

function App() {
  const [topCrops, setTopCrops] = useState([]);
  const [results, setResults] = useState([]);
  const [cropList, setCropList] = useState([]);
  const [states, setStates] = useState([]);
  const [markets, setMarkets] = useState([]);

  const [selectedCrop, setSelectedCrop] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedMarket, setSelectedMarket] = useState("");
  const [language, setLanguage] = useState("en");
  const [labels, setLabels] = useState(defaultLabels);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // ----------------- TRANSLATE HELPER -----------------
  const translateText = async (text) => {
    if (!text || language === "en") return text;
    try {
      const res = await axios.post("http://localhost:5050/translate", {
        text,
        dest: language
      });
      return res.data.translated_text || text;
    } catch (err) {
      console.error(err);
      return text;
    }
  };

  const translateColumns = async (rows) => {
    return await Promise.all(
      rows.map(async (row) => ({
        ...row,
        crop: await translateText(row.crop),
        market: await translateText(row.market),
        state: await translateText(row.state)
      }))
    );
  };

  // ----------------- LOAD TOP CROPS -----------------
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await axios.get("http://localhost:5050/api/top-crops");
        setTopCrops(res.data.data);
        setCropList(res.data.cropList);
      } catch (err) {
        setError("Failed to load top crops");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // ----------------- LOAD STATES -----------------
  useEffect(() => {
    if (!selectedCrop) return;
    setSelectedState("");
    setSelectedMarket("");
    setMarkets([]);
    setResults([]);

    axios
      .get(`http://localhost:5050/api/states?crop=${selectedCrop}`)
      .then((res) => setStates(res.data.states));
  }, [selectedCrop]);

  // ----------------- LOAD MARKETS -----------------
  useEffect(() => {
    if (!selectedState) return;
    setSelectedMarket("");
    setResults([]);

    axios
      .get(
        `http://localhost:5050/api/markets?crop=${selectedCrop}&state=${selectedState}`
      )
      .then((res) => setMarkets(res.data.markets));
  }, [selectedState]);

  // ----------------- HANDLE SEARCH -----------------
  const handleSearch = async () => {
    if (!selectedCrop || !selectedState || !selectedMarket) return;
    setLoading(true);
    try {
      const res = await axios.get(
        `http://localhost:5050/api/filter-crops?crop=${selectedCrop}&state=${selectedState}&market=${selectedMarket}`
      );
      if (res.data.error) {
        setError(res.data.error);
        setResults([]);
      } else {
        setResults(res.data.data);
        setError("");
      }
    } catch {
      setError("Failed to fetch results");
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  // ----------------- TRANSLATE UI + DATA -----------------
  useEffect(() => {
    const translateAll = async () => {
      if (language === "en") {
        setLabels(defaultLabels);
      } else {
        const translatedLabels = {};
        for (const key in defaultLabels) {
          translatedLabels[key] = await translateText(defaultLabels[key]);
        }
        setLabels(translatedLabels);
      }

      setTopCrops(await translateColumns(topCrops));
      setResults(await translateColumns(results));
      setCropList(await Promise.all(cropList.map((c) => translateText(c))));
      setStates(await Promise.all(states.map((s) => translateText(s))));
      setMarkets(await Promise.all(markets.map((m) => translateText(m))));
    };

    translateAll();
  }, [language]);

  return (
    <div style={{ padding: 20, fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ textAlign: "center", marginBottom: 20 }}>🌾 {labels.title}</h1>

      {/* LANGUAGE SELECT */}
      <div style={{ marginBottom: 20, display: "flex", alignItems: "center", gap: 10 }}>
        <label>🌐 {labels.selectLanguage}: </label>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          style={{ padding: 5, minWidth: 120 }}
        >
          {languages.map((l, i) => (
            <option key={i} value={l.code}>
              {l.label}
            </option>
          ))}
        </select>
      </div>

      {/* FILTER SECTION */}
      <div style={{ marginBottom: 20, display: "flex", gap: 10, flexWrap: "wrap" }}>
        <select
          value={selectedCrop}
          onChange={(e) => setSelectedCrop(e.target.value)}
          style={{ padding: 8, minWidth: 150 }}
        >
          <option value="">{labels.selectCrop}</option>
          {cropList.map((c, i) => (
            <option key={i} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select
          value={selectedState}
          onChange={(e) => setSelectedState(e.target.value)}
          disabled={!states.length}
          style={{ padding: 8, minWidth: 150, opacity: states.length ? 1 : 0.5 }}
        >
          <option value="">{labels.selectState}</option>
          {states.map((s, i) => (
            <option key={i} value={s}>
              {s}
            </option>
          ))}
        </select>

        <select
          value={selectedMarket}
          onChange={(e) => setSelectedMarket(e.target.value)}
          disabled={!markets.length}
          style={{ padding: 8, minWidth: 150, opacity: markets.length ? 1 : 0.5 }}
        >
          <option value="">{labels.selectMarket}</option>
          {markets.map((m, i) => (
            <option key={i} value={m}>
              {m}
            </option>
          ))}
        </select>

        <button
          onClick={handleSearch}
          disabled={!selectedMarket || loading}
          style={{
            padding: "8px 16px",
            backgroundColor: "#28a745",
            color: "#fff",
            border: "none",
            cursor: selectedMarket && !loading ? "pointer" : "not-allowed",
            borderRadius: 4
          }}
        >
          {loading ? "⏳ Loading..." : labels.search}
        </button>
      </div>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* RESULTS TABLE */}
      {results.length > 0 && (
        <div style={{ overflowX: "auto", marginBottom: 30 }}>
          <table
            style={{ width: "100%", borderCollapse: "collapse", minWidth: 600 }}
          >
            <thead style={{ backgroundColor: "#f0f0f0" }}>
              <tr>
                <th style={{ padding: 8, border: "1px solid #ddd" }}>{labels.crop}</th>
                <th style={{ padding: 8, border: "1px solid #ddd" }}>{labels.market}</th>
                <th style={{ padding: 8, border: "1px solid #ddd" }}>{labels.state}</th>
                <th style={{ padding: 8, border: "1px solid #ddd" }}>{labels.date}</th>
                <th style={{ padding: 8, border: "1px solid #ddd" }}>{labels.price}</th>
              </tr>
            </thead>
            <tbody>
              {results.map((r, i) => (
                <tr key={i}>
                  <td style={{ padding: 8, border: "1px solid #ddd" }}>{r.crop}</td>
                  <td style={{ padding: 8, border: "1px solid #ddd" }}>{r.market}</td>
                  <td style={{ padding: 8, border: "1px solid #ddd" }}>{r.state}</td>
                  <td style={{ padding: 8, border: "1px solid #ddd" }}>{r.date}</td>
                  <td style={{ padding: 8, border: "1px solid #ddd" }}>{r.modal_price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* TOP CROPS TABLE */}
      <div style={{ overflowX: "auto" }}>
        <table
          style={{ width: "100%", borderCollapse: "collapse", minWidth: 600 }}
        >
          <thead style={{ backgroundColor: "#f0f0f0" }}>
            <tr>
              <th style={{ padding: 8, border: "1px solid #ddd" }}>{labels.crop}</th>
              <th style={{ padding: 8, border: "1px solid #ddd" }}>{labels.market}</th>
              <th style={{ padding: 8, border: "1px solid #ddd" }}>{labels.state}</th>
              <th style={{ padding: 8, border: "1px solid #ddd" }}>{labels.date}</th>
              <th style={{ padding: 8, border: "1px solid #ddd" }}>{labels.price}</th>
            </tr>
          </thead>
          <tbody>
            {topCrops.length > 0 ? (
              topCrops.map((c, i) => (
                <tr key={i}>
                  <td style={{ padding: 8, border: "1px solid #ddd" }}>{c.crop}</td>
                  <td style={{ padding: 8, border: "1px solid #ddd" }}>{c.market}</td>
                  <td style={{ padding: 8, border: "1px solid #ddd" }}>{c.state}</td>
                  <td style={{ padding: 8, border: "1px solid #ddd" }}>{c.date}</td>
                  <td style={{ padding: 8, border: "1px solid #ddd" }}>{c.modal_price}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ textAlign: "center", padding: 8 }}>
                  {labels.noData}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
