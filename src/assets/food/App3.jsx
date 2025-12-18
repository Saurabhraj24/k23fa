import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home3 from "./Home3";
import Home2 from "./Home2";

const App3 = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home3 />} />
        <Route path="/details/:id" element={<Home2 />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App3;
