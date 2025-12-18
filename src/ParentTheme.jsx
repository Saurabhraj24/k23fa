import React, { useState, useCallback } from 'react';

const ParentTheme = () => {
  const [count, setCount] = useState(0);
  const [theme, setTheme] = useState('light');

  const changeCount = useCallback(() => {
    setCount(prev => prev + 1);
  }, []);

  const changeTheme = useCallback(() => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  }, []);

  return (
    <div>
      <h2>Count: {count}</h2>
      <h3>Theme: {theme}</h3>
      <button onClick={changeCount}>Increase Count</button>
      <button onClick={changeTheme}>Toggle Theme</button>
    </div>
  );
};

export default ParentTheme;
