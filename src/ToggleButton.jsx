import React, { useState } from "react";

const ToggleButton = () => {
  const [isOn, setIsOn] = useState(false);

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Toggle Status: {isOn ? "ON" : "OFF"}</h2>

      <button
        onClick={() => setIsOn(!isOn)}
        style={{
          padding: "10px 20px",
          fontSize: "18px",
          cursor: "pointer",
          backgroundColor: isOn ? "green" : "red",
          color: "white",
          border: "none",
          borderRadius: "6px",
        }}
      >
        {isOn ? "Turn OFF" : "Turn ON"}
      </button>
    </div>
  );
};

export default ToggleButton;
