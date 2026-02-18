import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./RegisterLogin.css";

function RegisterLogin() {
  const navigate = useNavigate();

  const [isRegistering, setIsRegistering] = useState(true);

  const [formData, setFormData] = useState({
    username: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = (e) => {
    e.preventDefault();

    const { username, password, confirmPassword } = formData;

    // 1️⃣ Check if passwords match
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    // 2️⃣ Check if username already exists
    const userExists = users.find(
      (user) => user.username === username
    );

    if (userExists) {
      alert("Username already exists!");
      return;
    }

    // 3️⃣ Save only username + password (not confirmPassword)
    const newUser = { username, password };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration successful!");
    setIsRegistering(false);

    // Clear form
    setFormData({
      username: "",
      password: "",
      confirmPassword: "",
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const validUser = users.find(
      (user) =>
        user.username === formData.username &&
        user.password === formData.password
    );

    if (!validUser) {
      alert("Invalid username or password!");
      return;
    }

    localStorage.setItem("currentUser", JSON.stringify(validUser));

    alert("Login successful!");
    navigate("/dashboard");
  };

  return (
    <div className="container">
      <div className="form-box">
        <h2>{isRegistering ? "Register" : "Login"}</h2>

        <form onSubmit={isRegistering ? handleRegister : handleLogin}>
          <input
            type="text"
            name="username"
            placeholder="Username"
            required
            value={formData.username}
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder={isRegistering ? "New Password" : "Password"}
            required
            value={formData.password}
            onChange={handleChange}
          />

          {isRegistering && (
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              required
              value={formData.confirmPassword}
              onChange={handleChange}
            />
          )}

          <button type="submit">
            {isRegistering ? "Register" : "Login"}
          </button>
        </form>

        <p>
          {isRegistering
            ? "Already have an account?"
            : "Don't have an account?"}
          <span
            className="toggle"
            onClick={() => setIsRegistering(!isRegistering)}
          >
            {isRegistering ? " Login here" : " Register here"}
          </span>
        </p>
      </div>
    </div>
  );
}

export default RegisterLogin;
