import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import dish from "./data";

const Home2 = () => {
  const { id } = useParams();
  const [apiData, setApiData] = useState({
    instruction: "",
    servings: ""
  });

  const selectedDish = dish.find((d) => d.id === Number(id));

  useEffect(() => {
    fetch(`https://dummyjson.com/recipes/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setApiData({
          instruction: Array.isArray(data.instructions)
            ? data.instructions.join(", ")
            : data.instructions || "No instruction found",
          servings: data.servings || data.serving || "N/A"
        });
      })
      .catch((err) => console.log("Error fetching data", err));
  }, [id]);

  if (!selectedDish) {
    return <h2>Dish not found!</h2>;
  }

  return (
    <div>
      <h1>Dish Details</h1>

      <h2>ID: {selectedDish.id}</h2>
      <h2>Name: {selectedDish.name}</h2>
      <h2>Price: ₹{selectedDish.price}</h2>

      <hr />

      <h3>Instruction: {apiData.instruction}</h3>
      <h3>Servings: {apiData.servings}</h3>
    </div>
  );
};

export default Home2;
