import React, { useState } from "react";

const PasswordToggle = () => {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const togglePassword = () => {
    setShowPassword((prevShow) => !prevShow);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Password Visibility Toggle</h2>

      <input
        type={showPassword ? "text" : "password"}
        placeholder="Enter your password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{
          padding: "8px",
          fontSize: "16px",
          borderRadius: "8px",
          border: "1px solid gray",
        }}
      />

      <div style={{ marginTop: "10px" }}>
        <button onClick={togglePassword}>
          {showPassword ? "Hide Password" : "Show Password"}
        </button>
      </div>
    </div>
  );
};

export default PasswordToggle;
