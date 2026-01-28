import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Profile.css";

export default function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({});

  // Fetch profile data
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get("http://localhost:5050/profile", {
          withCredentials: true,
        });

        if (res.data.success) {
          setUser(res.data.user);
          setFormData(res.data.user); // Initialize form data
        } else {
          alert(res.data.message || "Failed to fetch profile");
          navigate("/");
        }
      } catch (err) {
        alert("Error fetching profile — try logging in again");
        navigate("/");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  // Handle input change in edit mode
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Save updated profile
  const saveProfile = async () => {
    try {
      const res = await axios.put(
        "http://localhost:5050/update_profile",
        formData,
        { withCredentials: true }
      );

      if (res.data.success) {
        setUser(formData);
        setEditMode(false);
        alert("Profile updated successfully!");
      } else {
        alert(res.data.message || "Failed to update profile");
      }
    } catch (err) {
      alert("Error updating profile");
    }
  };

  // Logout
  const logout = async () => {
    try {
      await axios.post("http://localhost:5050/logout", {}, { withCredentials: true });
      navigate("/");
    } catch {
      alert("Logout failed");
    }
  };

  if (loading) return <div className="profile-container">Loading...</div>;
  if (!user) return null;

  return (
    <div className="profile-container">
      <div className="profile-box">
        <h1 className="profile-title">Profile</h1>

        {editMode ? (
          <>
             
  <button
    className="back-btn"
    onClick={() => navigate(-1)} // Go back to the previous page
    style={{
      marginBottom: "10px",
      padding: "6px 12px",
      backgroundColor: "#ccc",
      border: "none",
      borderRadius: "4px",
      cursor: "pointer"
    }}
  >
    ← Back
  </button>
            <div className="profile-field">
              <span className="label">Name:</span>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>
            <div className="profile-field">
              <span className="label">Mobile Number:</span>
              <input
                type="text"
                name="mobile_number"
                value={formData.mobile_number}
                onChange={handleChange}
              />
            </div>
            <div className="profile-field">
              <span className="label">Address:</span>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
              />
            </div>
            <div className="profile-field">
              <span className="label">Village:</span>
              <input
                type="text"
                name="village"
                value={formData.village}
                onChange={handleChange}
              />
            </div>
            <div className="profile-field">
              <span className="label">District:</span>
              <input
                type="text"
                name="district"
                value={formData.district}
                onChange={handleChange}
              />
            </div>
            
            <div className="profile-field">
              <span className="label">State:</span>
              <input
                type="text"
                name="state"
                value={formData.state}
                onChange={handleChange}
              />
            </div>

            <button className="save-btn" onClick={saveProfile}>
              Save
            </button>
            <button className="cancel-btn" onClick={() => setEditMode(false)}>
              Cancel
            </button>
          </>
        ) : (
          <> <button
    className="back-btn"
    onClick={() => navigate(-1)} // Go back to the previous page
    style={{
      marginBottom: "10px",
      padding: "6px 12px",
      backgroundColor: "#ccc",
      border: "none",
      borderRadius: "4px",
      cursor: "pointer"
    }}
  >
    ← Back
  </button>
 
<button
  className="irrigation-btn"
  onClick={() => navigate("/irri", { state: { user } })} // Pass user data if needed
  style={{
    marginTop: "10px",
    padding: "8px 16px",
    backgroundColor: "#4caf50",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  }}
>
  Manage Irrigation
</button>

            <div className="profile-field">
              <span className="label">Name:</span> {user.name}
            </div>
            <div className="profile-field">
              <span className="label">Email:</span> {user.email}
            </div>
            <div className="profile-field">
              <span className="label">Mobile Number:</span> {user.mobile_number}
            </div>
            <div className="profile-field">
              <span className="label">Address:</span> {user.address}
            </div>
            <div className="profile-field">
              <span className="label">Village:</span> {user.village}
            </div>
            <div className="profile-field">
              <span className="label">District:</span> {user.district}
            </div>
            <div className="profile-field">
              <span className="label">State:</span> {user.state}
            </div>
            <div className="profile-field">
              <span className="label">Created At:</span>{" "}
              {new Date(user.created_at).toLocaleString()}
            </div>

            <button className="edit-btn" onClick={() => setEditMode(true)}>
              Edit Profile
            </button>
            <button className="logout-btn" onClick={logout}>
              Logout
            </button>
          </>
        )}
      </div>
    </div>
  );
}
