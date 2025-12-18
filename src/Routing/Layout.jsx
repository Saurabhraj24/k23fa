import React from "react";
import { BrowserRouter, Link, Outlet } from "react-router-dom";

function Layout() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Parent Routing Example</h1>
     

      <nav>
        <Link to="/Home" style={{ margin: "10px" }}>Home</Link>
        <Link to="/about" style={{ margin: "10px" }}>About</Link>
        <Link to="/contact" style={{ margin: "10px" }}>Contact</Link>
        <Link to="/data" style={{ margin: "10px" }}>Data</Link>
      </nav>

      <h1 />

      <Outlet />
    </div>
  );
}

export default Layout;
