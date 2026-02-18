import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import RegisterLogin from "./pages/RegisterLogin";
import Dashboard from "./pages/Dashboard";
import UploadProfile from "./pages/UploadProfile";
import ViewTeam from "./pages/ViewTeam";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<RegisterLogin />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/upload-profile" element={<UploadProfile />} />
        <Route path="/view-team" element={<ViewTeam />} />
      </Routes>
    </Router>
  );
}

export default App;
