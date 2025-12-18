import React, { useState } from 'react';

const UseStateExample = () => {
  const [count, setCount] = useState(0);

  const incre = () => {
    setCount(prevCount => prevCount + 1);
  };

  const decre = () => {
    setCount(prevCount => prevCount - 1);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>Count: {count}</h2>
      <button onClick={incre}>Increment</button>
      <button onClick={decre} style={{ marginLeft: '10px' }}>Decrement</button>
    </div>
  );
};

export default UseStateExample;
