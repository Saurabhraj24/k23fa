import React, { useState, useCallback } from "react";
import ChildComp from "./ChildComp";

const ParentComp = () => {
  const [count, setCount] = useState(0);

  const incre = useCallback(() => {
    setCount(prev => prev + 1);
  }, []);

  const decre = useCallback(() => {
    setCount(prev => prev - 1);
  }, []);

  console.log("Parent component rendered");

  return (
    <div>
      <h2>Count : {count}</h2>

      <ChildComp increment={incre} decrement={decre} />
    </div>
  );
};

export default ParentComp;
