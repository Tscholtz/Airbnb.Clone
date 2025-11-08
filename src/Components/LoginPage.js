import React, { useState } from "react";
import "./LoginPage.css";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // Simple validation
    if (!email || !password) {
      alert("Please enter both email and password.");
      return;
    }

    // Simulate login
    localStorage.setItem("user", JSON.stringify({ email }));
    alert("Login successful!");

    // Redirect 
    localStorage.setItem("user", JSON.stringify({ name: "Taryn", email }));
    navigate("/listings");

  };

  return (
    <div className="login-page">
      <h2>Log in to Host</h2>
      <form onSubmit={handleLogin}>
        <label>Email</label>
        <input
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Log In</button>
      </form>
    </div>
  );
};

export default LoginPage;
