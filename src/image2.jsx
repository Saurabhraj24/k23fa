import React from "react";
import "./tailwindStyle.css";

function Card() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-2xl p-8 max-w-md text-center">
        <img
          src="https://via.placeholder.com/100"
          alt="Profile"
          className="w-24 h-24 rounded-full mx-auto border-4 border-blue-500"
        />
        <p className="mt-6 text-gray-600 italic">
          "Tailwind CSS made designing so simple! I could create responsive layouts
          without writing a single CSS file."
        </p>
        <h3 className="mt-4 font-semibold text-gray-800 text-lg">— Ankit Sharma</h3>
        <p className="text-gray-500">Frontend Developer</p>
      </div>
    </div>
  );
}

export default Card;
