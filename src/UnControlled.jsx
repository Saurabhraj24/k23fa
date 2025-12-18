import React, { useRef } from "react";

const UnControlled = () => {
  const Ref1 = useRef(null);
  const Ref2 = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const firstName = Ref1.current.value;
    const lastName = Ref2.current.value;

    alert(`First Name: ${firstName}\nLast Name: ${lastName}`);
  };

  return (
    <div style={container}>
      <h2 style={title}>Uncontrolled Component Form</h2>

      <form onSubmit={handleSubmit} style={form}>
        
        <label style={label}>
          First Name
          <input type="text" ref={Ref1} style={input} />
        </label>

        <label style={label}>
          Last Name
          <input type="text" ref={Ref2} style={input} />
        </label>

        <button type="submit" style={button}>
          Submit Form
        </button>

      </form>
    </div>
  );
};

/* Inline Styles */

const container = {
  minHeight: "100vh",
  backgroundColor: "yellow",   // ✅ Yellow background
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const form = {
  background: "red",
  padding: "25px",
  borderRadius: "10px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
  width: "300px",
  display: "flex",
  flexDirection: "column",
};

const title = {
  textAlign: "center",
  marginBottom: "20px",
};

const label = {
  display: "flex",
  flexDirection: "column",
  marginBottom: "15px",
  fontSize: "14px",
};

const input = {
  padding: "8px",
  marginTop: "5px",
  borderRadius: "5px",
  border: "1px solid #ccc",
  fontSize: "14px",
};

const button = {
  background: "black",
  color: "white",
  border: "none",
  padding: "10px",
  borderRadius: "6px",
  cursor: "pointer",
  marginTop: "10px",
  fontSize: "14px",
};

export default UnControlled;
