import React, { useState } from "react";

function FetchMethod() {
  const [user, setUser] = useState(null);

  // HTTP FETCH METHOD
  const fetchUserDetails = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users/1"
      );

      const data = await response.json();

      setUser({
        name: data.name,
        email: data.email,
      });
    } catch (error) {
      console.error("Failed to fetch user:", error);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>User Details</h2>

      {/* Submit Button */}
      <button
        onClick={fetchUserDetails}
        style={{
          padding: "10px 18px",
          border: "none",
          borderRadius: "6px",
          background: "green",
          color: "white",
          cursor: "pointer",
        }}
      >
        Submit
      </button>

      {/* User Data */}
      {user && (
        <div
          style={{
            marginTop: "20px",
            padding: "15px",
            display: "inline-block",
            background: "#f3f3f3",
            borderRadius: "10px",
          }}
        >
          <h3>Name: {user.name}</h3>
          <p>Email: {user.email}</p>
        </div>
      )}
    </div>
  );
}

export default FetchMethod;
