import React from "react";

const ChildTheme = ({ changeCount, changeTheme }) => {
  console.log("ChildTheme component rendered");

  return (
    <div>
      <button onClick={changeCount}>Increase Count (Child)</button>
      <button onClick={changeTheme}>Toggle Theme (Child)</button>
    </div>
  );
};

export default ChildTheme;
