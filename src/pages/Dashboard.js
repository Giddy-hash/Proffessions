import React from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("currentUser"));

  return (
    <div className="dashboard-container">
      <h1 className="welcome-text">
        Welcome {user?.username}
      </h1>

      <div className="card-container">

        <div
          className="dashboard-card"
          onClick={() => navigate("/upload-profile")}
        >
          <h2>Upload Profile</h2>
          <p>Create and manage your professional profile.</p>
        </div>

        <div
          className="dashboard-card"
          onClick={() => navigate("/view-team")}
        >
          <h2>View The Team</h2>
          <p>Explore all registered professionals.</p>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;
