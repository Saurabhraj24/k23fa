import React from "react";
import "./twocards.css";

const TwoCards = () => {
  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <h1 className="logo">My Website</h1>
        <ul className="nav-links">
          <li>Home</li>
          <li>Services</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
      </nav>

      {/* Home Section */}
      <section className="home-section">
        <h2>Welcome to My Website</h2>
        <p>Here are some key highlights:</p>
        <ul className="home-points">
          <li>✔ Clean and modern UI</li>
          <li>✔ Responsive design</li>
          <li>✔ Easy to customize</li>
          <li>✔ Built using React and CSS</li>
        </ul>
      </section>

      {/* Cards Section */}
      <div className="card-container">
        <div className="card">
          <h2>Card One</h2>
          <p>This is the first card. You can add any content here.</p>
        </div>

        <div className="card">
          <h2>Card Two</h2>
          <p>This is the second card. Customize it however you want.</p>
        </div>
      </div>
    </div>
  );
};

export default TwoCards;
