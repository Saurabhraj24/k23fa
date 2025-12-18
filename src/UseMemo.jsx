import React, { useState, useCallback, useMemo } from "react";

const UseMemo = () => {
  const [count, setCount] = useState(0);
  const [theme, setTheme] = useState("light");

  const changeCount = useCallback(() => {
    setCount(prev => prev + 1);
  }, []);

  const changeTheme = useCallback(() => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  }, []);

  const complexCalculation = () => {
    let i = 0;
    while (i < 100000000) {
      i++;
    }
    return i;
  };

 
  const expensiveValue = useMemo(() => complexCalculation(), [count]);

  // NEW: Memoized multiply-by-2 value
  const multipliedValue = useMemo(() => count * 2, [count]);

  return (
    <div>
      <h2>Count: {count}</h2>
      <h3>Multiply by 2: {multipliedValue}</h3>

      <h3>Theme: {theme}</h3>
      <h3>Expensive Value: {expensiveValue}</h3>

      <button onClick={changeCount}>Increase Count</button>
      <button onClick={changeTheme}>Toggle Theme</button>
    </div>
  );
};

export default UseMemo;
