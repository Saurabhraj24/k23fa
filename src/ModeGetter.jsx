import React, { useContext } from "react";
import { ModeContext } from "./ModeContext.jsx";

const App = () => {
  const { mode, toggleMode } = useContext(ModeContext);

  const appStyle = {
    backgroundColor: mode === "light" ? "#ffffff" : "#222222",
    color: mode === "light" ? "#000000" : "#ffffff",
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  };

  return (
    <div style={appStyle}>
      <h1>Current Mode: {mode.toUpperCase()}</h1>
      <button onClick={toggleMode}>
        Switch to {mode === "light" ? "Dark" : "Light"} Mode
      </button>
    </div>
  );
};

export default App;
