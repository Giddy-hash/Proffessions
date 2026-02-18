import React, { useState } from "react";
import "./ViewTeam.css";

function ViewTeam() {
  const profiles = JSON.parse(localStorage.getItem("profiles")) || [];

  const professions = [...new Set(profiles.map(p => p.profession))];

  const [selectedProfession, setSelectedProfession] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);

  const filteredProfiles = profiles.filter(
    p => p.profession === selectedProfession
  );

  return (
    <div className="view-container">
      <h1>View The Team</h1>

      <select
        className="profession-select"
        onChange={(e) => {
          setSelectedProfession(e.target.value);
          setSelectedUser(null);
        }}
      >
        <option value="">Select Profession</option>
        {professions.map((prof, index) => (
          <option key={index}>{prof}</option>
        ))}
      </select>

      <div className="team-list">
        {filteredProfiles.map((person, index) => (
          <div
            key={index}
            className="team-card"
            onClick={() => setSelectedUser(person)}
          >
            {person.fullName}
          </div>
        ))}
      </div>

      {selectedUser && (
        <div className="details-card">
          <h2>{selectedUser.fullName}</h2>
          <p><strong>Phone:</strong> {selectedUser.phone}</p>
          <p><strong>Nationality:</strong> {selectedUser.nationality}</p>
          <p><strong>Gender:</strong> {selectedUser.gender}</p>
          <p><strong>Profession:</strong> {selectedUser.profession}</p>
          <p><strong>Services:</strong> {selectedUser.services.join(", ")}</p>
        </div>
      )}
    </div>
  );
}

export default ViewTeam;
