import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Irri() {
  const navigate = useNavigate();

  /* ===========================
     STATE
  ============================ */
  const [formData, setFormData] = useState({
    land_id: "",
    crop_type: "", // <-- Added crop selection
    irrigation_types: [],
    water_sources: [],
    machinery_available: [],
    last_irrigation_date: "",
    water_availability: "Medium",
    irrigation_frequency: "Daily",
    land_image: null,
    crop_image: null,
    irrigation_setup_image: null,
  });

  /* ===========================
     OPTIONS
  ============================ */
  const cropOptions = ["Wheat", "Corn", "Rice", "Soybean", "Barley"];
  const irrigationOptions = ["Drip", "Sprinkler", "Canal", "Borewell", "Rainfed"];
  const waterSources = ["Well", "River", "Tank", "Borewell"];
  const machineryOptions = ["Tractor", "Pump Set", "Harvesting Machine"];
  const waterLevels = ["Low", "Medium", "High"];
  const frequencyOptions = ["Daily", "Weekly", "As Required"];

  /* ===========================
     HANDLERS
  ============================ */
  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    // Checkbox (multiple values)
    if (type === "checkbox") {
      setFormData((prev) => ({
        ...prev,
        [name]: checked
          ? [...prev[name], value]
          : prev[name].filter((v) => v !== value),
      }));
    }

    // File upload (Base64)
    else if (type === "file") {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({
          ...prev,
          [name]: reader.result,
        }));
      };
      reader.readAsDataURL(files[0]);
    }

    // Normal input or select
    else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5050/add_irrigation",
        formData,
        { withCredentials: true }
      );

      if (res.data.success) {
        alert("Irrigation details saved successfully!");
        navigate("/profile");
      } else {
        alert(res.data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Error saving irrigation details");
    }
  };

  /* ===========================
     UI
  ============================ */
  return (
    <div style={styles.container}>
      <h2>Irrigation Management</h2>
      <button
        style={{
          marginBottom: "20px",
          padding: "6px 12px",
          backgroundColor: "#ccc",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
        onClick={() => navigate(-1)}
      >
        ← Back to Profile
      </button>

      <form onSubmit={handleSubmit} style={styles.form}>

        {/* Land ID */}
        <div style={styles.field}>
          <label>Land ID</label>
          <input
            type="text"
            name="land_id"
            value={formData.land_id}
            onChange={handleChange}
            required
          />
        </div>

        {/* Crop Type */}
        <div style={styles.field}>
          <label>Crop Type</label>
          <select
            name="crop_type"
            value={formData.crop_type}
            onChange={handleChange}
            required
          >
            <option value="">Select Crop</option>
            {cropOptions.map((crop) => (
              <option key={crop} value={crop}>
                {crop}
              </option>
            ))}
          </select>
        </div>

        {/* Irrigation Types */}
        <div style={styles.field}>
          <label>Irrigation Types</label>
          <div style={styles.checkboxGroup}>
            {irrigationOptions.map((opt) => (
              <label key={opt}>
                <input
                  type="checkbox"
                  name="irrigation_types"
                  value={opt}
                  onChange={handleChange}
                />
                {opt}
              </label>
            ))}
          </div>
        </div>

        {/* Water Sources */}
        <div style={styles.field}>
          <label>Water Sources</label>
          <div style={styles.checkboxGroup}>
            {waterSources.map((opt) => (
              <label key={opt}>
                <input
                  type="checkbox"
                  name="water_sources"
                  value={opt}
                  onChange={handleChange}
                />
                {opt}
              </label>
            ))}
          </div>
        </div>

        {/* Machinery */}
        <div style={styles.field}>
          <label>Machinery Available</label>
          <div style={styles.checkboxGroup}>
            {machineryOptions.map((opt) => (
              <label key={opt}>
                <input
                  type="checkbox"
                  name="machinery_available"
                  value={opt}
                  onChange={handleChange}
                />
                {opt}
              </label>
            ))}
          </div>
        </div>

        {/* Last Irrigation Date */}
        <div style={styles.field}>
          <label>Last Irrigation Date</label>
          <input
            type="date"
            name="last_irrigation_date"
            onChange={handleChange}
          />
        </div>

        {/* Water Availability */}
        <div style={styles.field}>
          <label>Water Availability</label>
          <select
            name="water_availability"
            value={formData.water_availability}
            onChange={handleChange}
          >
            {waterLevels.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </div>

        {/* Irrigation Frequency */}
        <div style={styles.field}>
          <label>Irrigation Frequency</label>
          <select
            name="irrigation_frequency"
            value={formData.irrigation_frequency}
            onChange={handleChange}
          >
            {frequencyOptions.map((freq) => (
              <option key={freq} value={freq}>
                {freq}
              </option>
            ))}
          </select>
        </div>

        {/* Images */}
        <div style={styles.field}>
          <label>Land Image</label>
          <input type="file" name="land_image" onChange={handleChange} />
        </div>

        <div style={styles.field}>
          <label>Crop Image</label>
          <input type="file" name="crop_image" onChange={handleChange} />
        </div>

        <div style={styles.field}>
          <label>Irrigation Setup Image</label>
          <input
            type="file"
            name="irrigation_setup_image"
            onChange={handleChange}
          />
        </div>

        {/* Submit */}
        <button type="submit" style={styles.button}>
          Save Irrigation Details
        </button>
      </form>
    </div>
  );
}

/* ===========================
   STYLES
============================ */
const styles = {
  container: {
    maxWidth: "600px",
    margin: "0 auto",
    padding: "30px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  field: {
    display: "flex",
    flexDirection: "column",
  },
  checkboxGroup: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
  },
  button: {
    padding: "10px",
    backgroundColor: "#4CAF50",
    color: "#fff",
    border: "none",
    cursor: "pointer",
  },
};
