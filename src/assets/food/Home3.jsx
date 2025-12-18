import React from "react";
import { useNavigate } from "react-router-dom";
import dish from "./data";

const Home3 = () => {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Food Menu</h1>

      {dish.map((item) => (
        <div
          key={item.id}
          style={{
            border: "1px solid black",
            margin: "10px",
            padding: "10px",
            width: "300px"
          }}
        >
          <h3>{item.name}</h3>
          <p>Price: ₹{item.price}</p>

          <button onClick={() => navigate(`/details/${item.id}`)}>
            View Details
          </button>
        </div>
      ))}
    </div>
  );
};

export default Home3;
