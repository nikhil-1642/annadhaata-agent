import React, { useEffect, useState } from "react";
import axios from "axios";

const AllLandIrrigation = () => {
  const [lands, setLands] = useState([]);
  const [selectedLand, setSelectedLand] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Sliders and dropdown
  const [soilMoisture, setSoilMoisture] = useState(0);
  const [rainProb, setRainProb] = useState(0);
  const [growthStage, setGrowthStage] = useState(1); // numeric for DB
  const [updating, setUpdating] = useState(false);

  // Timer
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [timer, setTimer] = useState("00:00:00");

  const growthStageOptions = [
    { label: "Seedling", value: 1 },
    { label: "Vegetative", value: 2 },
    { label: "Flowering", value: 3 },
    { label: "Mature", value: 4 },
    { label: "Harvest", value: 5 },
  ];
const growthStageMap = {
  Seedling: 1,
  Vegetative: 2,
  Flowering: 3,
  Mature: 4,
  Harvest: 5,
};

  // Fetch all lands on mount
  useEffect(() => {
    axios
      .get("http://localhost:5050/get_all_land_irrigation", {
        withCredentials: true,
      })
      .then((res) => {
        if (res.data.success) setLands(res.data.data);
        else setError("No land data found");
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load land data");
        setLoading(false);
      });
  }, []);

  // Initialize land details and timer when land is opened
  useEffect(() => {
    if (!selectedLand) return;

    // Set sliders and dropdown
    setSoilMoisture(selectedLand.soil_moisture || 0);
    setRainProb(selectedLand.rain_probability || 0);
    setGrowthStage(
  typeof selectedLand.growth_stage === "string"
    ? growthStageMap[selectedLand.growth_stage]
    : selectedLand.growth_stage || 1
);


    // Set timer from DB
    let initialSeconds = 0;
    if (selectedLand.timer) {
      const parts = selectedLand.timer.split(":").map(Number);
      initialSeconds = parts[0] * 3600 + parts[1] * 60 + parts[2];
    }
    setTimerSeconds(initialSeconds);

    // Start interval to update timer continuously
    const interval = setInterval(() => {
      setTimerSeconds((prev) => {
        const newSeconds = prev + 1;

        // Format timer
        const hrs = Math.floor(newSeconds / 3600);
        const mins = Math.floor((newSeconds % 3600) / 60);
        const secs = newSeconds % 60;
        const formatted = `${hrs.toString().padStart(2, "0")}:${mins
          .toString()
          .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;

        setTimer(formatted);

        // Send timer update to backend
        axios.post(
          "http://localhost:5050/update_timer",
          {
            land_id: selectedLand.land_id,
            timer: formatted,
          },
          { withCredentials: true }
        );

        return newSeconds;
      });
    }, 1000);

    return () => clearInterval(interval); // cleanup on land change
  }, [selectedLand]);

  // Open a land
  const openLand = (landId) => {
    axios
      .get(`http://localhost:5050/get_land_irrigation/${landId}`, {
        withCredentials: true,
      })
      .then((res) => {
        if (res.data.success) setSelectedLand(res.data.data);
      });
  };

  const goBack = () => setSelectedLand(null);

  const toggleBore = (status) => {
    axios
      .post(
        "http://localhost:5050/update_bore_status",
        { land_id: selectedLand.land_id, bore_status: status },
        { withCredentials: true }
      )
      .then((res) => {
        if (res.data.success) {
          setSelectedLand({ ...selectedLand, bore_status: status });
        }
      });
  };

  // Save other details (excluding timer)
  const saveDetails = () => {
    setUpdating(true);
    axios
      .post(
        "http://localhost:5050/update_land_details",
        {
          land_id: selectedLand.land_id,
          soil_moisture: soilMoisture,
          rain_probability: rainProb,
          growth_stage: growthStage,
          crop_type: selectedLand.crop_type_id

        },
        { withCredentials: true }
      )
      .then((res) => {
        if (res.data.success) {
          alert("Details updated successfully!");
          setSelectedLand({
            ...selectedLand,
            soil_moisture: soilMoisture,
            rain_probability: rainProb,
            growth_stage: growthStage,
          });
        }
        setUpdating(false);
      })
      .catch(() => setUpdating(false));
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  // Detail view
  if (selectedLand) {
    return (
      <div style={styles.detailsPage}>
        <button onClick={goBack} style={styles.backBtn}>
          ← Back
        </button>

        <h2>Land No: {selectedLand.land_id}</h2>

        {/* Bore control */}
        <div style={styles.boreBox}>
          <p>
            <strong>Bore Status:</strong>{" "}
            <span
              style={{
                color:
                  selectedLand.bore_status === "Active" ? "green" : "red",
                fontWeight: "bold",
              }}
            >
              {selectedLand.bore_status}
            </span>
          </p>

          {selectedLand.bore_status === "Active" ? (
            <button
              style={{ ...styles.boreBtn, background: "red" }}
              onClick={() => toggleBore("Inactive")}
            >
              Deactivate Bore
            </button>
          ) : (
            <button
              style={{ ...styles.boreBtn, background: "green" }}
              onClick={() => toggleBore("Active")}
            >
              Activate Bore
            </button>
          )}
        </div>

        {/* Timer */}
        <div style={styles.timerBox}>
          <h3>Timer</h3>
          <p style={{ fontSize: "24px", fontWeight: "bold" }}>{timer}</p>
        </div>

        {/* Inputs */}
        <div style={styles.inputSection}>
          <div style={styles.inputBox}>
            <label>Soil Moisture: {soilMoisture}%</label>
            <input
              type="range"
              min="0"
              max="100"
              value={soilMoisture}
              onChange={(e) => setSoilMoisture(Number(e.target.value))}
            />
          </div>

          <div style={styles.inputBox}>
            <label>Rain Probability: {rainProb}%</label>
            <input
              type="range"
              min="0"
              max="100"
              value={rainProb}
              onChange={(e) => setRainProb(Number(e.target.value))}
              style={{ direction: "rtl" }}
            />
          </div>

          <div style={styles.inputBox}>
            <label>Growth Stage:</label>
            <select
              value={growthStage}
              onChange={(e) => setGrowthStage(Number(e.target.value))}
            >
              {growthStageOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <button
            style={{ ...styles.boreBtn, background: "#1976d2", marginTop: 10 }}
            onClick={saveDetails}
            disabled={updating}
          >
            {updating ? "Updating..." : "Save Details"}
          </button>
        </div>

        {/* Other details */}
        <div style={styles.grid}>
          <Info label="Crop Type" value={selectedLand.crop_type} />
          <Info label="Water Availability" value={selectedLand.water_availability} />
          <Info label="Irrigation Frequency" value={selectedLand.irrigation_frequency} />
          <Info label="Flow Rate" value={selectedLand.flow_rate} />
          <Info label="Irrigation Duration" value={selectedLand.irrigation_duration} />
        </div>

        {/* Images */}
        <h3>Images</h3>
        <div style={styles.imageGrid}>
          {selectedLand.land_image && <ImageBox title="Land Image" src={selectedLand.land_image} />}
          {selectedLand.crop_image && <ImageBox title="Crop Image" src={selectedLand.crop_image} />}
          {selectedLand.irrigation_setup_image && <ImageBox title="Irrigation Setup" src={selectedLand.irrigation_setup_image} />}
        </div>
      </div>
    );
  }

  // Land list view
  return (
    <div style={styles.container}>
      {lands.map((land) => (
        <div
          key={land.id}
          style={styles.card}
          onClick={() => openLand(land.land_id)}
        >
          <h3>Land No: {land.land_id}</h3>
          <p><strong>Crop:</strong> {land.crop_type || "N/A"}</p>
          <p>
            <strong>Bore:</strong>{" "}
            <span
              style={{
                color: land.bore_status === "Active" ? "green" : "red",
                fontWeight: "bold",
              }}
            >
              {land.bore_status}
            </span>
          </p>

          {land.land_image && (
            <img src={land.land_image} alt="Land" style={styles.image} />
          )}
        </div>
      ))}
    </div>
  );
};

const Info = ({ label, value }) => (
  <div style={styles.infoBox}>
    <strong>{label}</strong>
    <p>{value ?? "N/A"}</p>
  </div>
);

const ImageBox = ({ title, src }) => (
  <div style={styles.imageBox}>
    <p><strong>{title}</strong></p>
    <img src={src} alt={title} style={styles.detailImage} />
  </div>
);

const styles = {
  container: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px", padding: "20px" },
  card: { background: "#fff", padding: "15px", borderRadius: "10px", boxShadow: "0 2px 10px rgba(0,0,0,0.1)", cursor: "pointer" },
  image: { width: "100%", height: "160px", objectFit: "cover", borderRadius: "8px", marginTop: "10px" },
  detailsPage: { padding: "20px" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "15px", marginBottom: "20px" },
  infoBox: { background: "#f5f5f5", padding: "12px", borderRadius: "8px" }, 
  imageGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px" },
  imageBox: { background: "#fff", padding: "10px", borderRadius: "10px", boxShadow: "0 1px 6px rgba(0,0,0,0.1)" },
  detailImage: { width: "100%", height: "220px", objectFit: "cover", borderRadius: "8px" },
  boreBox: { background: "#fff", padding: "15px", borderRadius: "10px", marginBottom: "20px", display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: "0 1px 6px rgba(0,0,0,0.1)" },
  boreBtn: { padding: "10px 16px", border: "none", borderRadius: "6px", color: "#fff", cursor: "pointer", fontWeight: "bold" },
  backBtn: { marginBottom: "15px", padding: "8px 14px", border: "none", borderRadius: "6px", background: "#1976d2", color: "#fff", cursor: "pointer" },
  inputSection: { background: "#f5f5f5", padding: "15px", borderRadius: "10px", marginBottom: "20px", display: "grid", gap: "15px" },
  inputBox: { display: "flex", flexDirection: "column", gap: "5px" },
  timerBox: { background: "#fff", padding: "15px", borderRadius: "10px", marginBottom: "20px", textAlign: "center", boxShadow: "0 1px 6px rgba(0,0,0,0.1)" },
};

export default AllLandIrrigation;
