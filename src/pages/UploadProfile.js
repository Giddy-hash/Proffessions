import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./UploadProfile.css";

function UploadProfile() {
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const [formData, setFormData] = useState({
    fullName: "",
    idNumber: "",
    phone: "",
    nationality: "",
    gender: "",
    profession: "",
    services: [],
  });

  const [otherService, setOtherService] = useState(""); // <-- new state

  const servicesList = [
    "Cooking",
    "Cleaning",
    "Watchguard",
    "Babysitting",
    "Other",
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === "services") {
      let newServices = [...formData.services];
      if (checked) {
        newServices.push(value);
      } else {
        newServices = newServices.filter((s) => s !== value);
        if (value === "Other") setOtherService(""); // clear other service when unchecked
      }
      setFormData({ ...formData, services: newServices });
    } else if (name === "otherService") {
      setOtherService(value);
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSave = (e) => {
    e.preventDefault();

    let finalServices = [...formData.services];
    if (formData.services.includes("Other") && otherService.trim() !== "") {
      finalServices = finalServices.filter(s => s !== "Other"); // remove generic "Other"
      finalServices.push(otherService.trim()); // add custom service
    }

    const profiles = JSON.parse(localStorage.getItem("profiles")) || [];

    profiles.push({
      ...formData,
      services: finalServices,
      username: currentUser.username,
    });

    localStorage.setItem("profiles", JSON.stringify(profiles));

    alert("Profile saved successfully!");
    navigate("/dashboard");
  };

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/");
  };

  return (
    <div className="upload-container">
      <h1>Upload Your Profile</h1>

      <form className="upload-form" onSubmit={handleSave}>
        <input
          name="fullName"
          placeholder="Full Name"
          required
          onChange={handleChange}
        />
        <input
          name="idNumber"
          placeholder="Identification Number"
          required
          onChange={handleChange}
        />
        <input
          name="phone"
          placeholder="Phone Number"
          required
          onChange={handleChange}
        />
        <input
          name="nationality"
          placeholder="Nationality"
          required
          onChange={handleChange}
        />

        <select name="gender" required onChange={handleChange}>
          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
        </select>

        <input
          name="profession"
          placeholder="Profession"
          required
          onChange={handleChange}
        />

        <div className="services-section">
          <p><strong>Select Services you can offer:</strong></p>
          {servicesList.map((service) => (
            <label key={service}>
              <input
                type="checkbox"
                name="services"
                value={service}
                onChange={handleChange}
              />
              {service}
            </label>
          ))}

          {/* Show text input if Other is checked */}
          {formData.services.includes("Other") && (
            <input
              type="text"
              name="otherService"
              placeholder="Enter your service"
              value={otherService}
              onChange={handleChange}
              required
            />
          )}
        </div>

        <button type="submit" className="save-btn">
          Save Profile
        </button>
        <button
          type="button"
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>
      </form>
    </div>
  );
}

export default UploadProfile;
