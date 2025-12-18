import React, { useState } from "react";

function PostMethod() {
  const [user, setUser] = useState(null);

  const postUserDetails = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: "Saurabh Raj",
            email: "saurabh@example.com",
          }),
        }
      );

      const data = await response.json();
      setUser(data);
    } catch (error) {
      console.error("POST failed:", error);
    }
  };

  const putUserDetails = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users/1",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: "Saurabh Raj (Updated)",
            email: "saurabh.updated@example.com",
          }),
        }
      );

      const data = await response.json();
      setUser(data);
    } catch (error) {
      console.error("PUT failed:", error);
    }
  };

  const deleteUserDetails = async () => {
    try {
      await fetch("https://jsonplaceholder.typicode.com/users/1", {
        method: "DELETE",
      });
      setUser(null);
    } catch (error) {
      console.error("DELETE failed:", error);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>User API Demo (POST, PUT & DELETE)</h2>

      <div style={{ display: "flex", justifyContent: "center", gap: "15px" }}>
        <button
          style={{
            padding: "10px 16px",
            background: "#1976d2",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
          onClick={postUserDetails}
        >
          Submit (POST)
        </button>

        <button
          style={{
            padding: "10px 16px",
            background: "#ff9800",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
          onClick={putUserDetails}
        >
          Update (PUT)
        </button>

        <button
          style={{
            padding: "10px 16px",
            background: "#d32f2f",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
          onClick={deleteUserDetails}
        >
          Delete
        </button>
      </div>

      {user && (
        <div
          style={{
            marginTop: "20px",
            padding: "15px",
            background: "#f4f4f4",
            borderRadius: "10px",
            display: "inline-block",
          }}
        >
          <h3>Name: {user.name}</h3>
          <p>Email: {user.email}</p>
        </div>
      )}
    </div>
  );
}

export default PostMethod;
