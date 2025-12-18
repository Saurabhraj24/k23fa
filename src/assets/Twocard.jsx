import React, { useState } from "react";

const TwoCard = () => {
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-white dark:bg-gray-900 transition-all duration-500">

        {/* Navbar */}
        <nav className="w-full bg-gray-900 dark:bg-gray-800 text-white px-10 py-4 
                        flex justify-between items-center shadow-md
                        transition-all duration-500">
          <h1 className="text-2xl font-bold transform transition-transform duration-300 hover:translate-x-1">
            My Website
          </h1>

          <ul className="flex gap-8 text-lg cursor-pointer">
            {["Home", "Services", "About", "Contact"].map((item) => (
              <li
                key={item}
                className="relative overflow-hidden group"
              >
                {/* Text */}
                <span className="group-hover:text-blue-400 transition-all duration-300">
                  {item}
                </span>

                {/* Underline animation */}
                <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-blue-400 
                                 group-hover:w-full transition-all duration-300"></span>
              </li>
            ))}
          </ul>

          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDark(!dark)}
            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg 
                       text-white transition-all duration-300"
          >
            {dark ? "Light Mode" : "Dark Mode"}
          </button>
        </nav>

        {/* Home Section */}
        <section className="text-center px-6 py-10 bg-white dark:bg-gray-900 
                            transition-all duration-500">
          <h2 className="text-3xl font-semibold text-gray-900 dark:text-white mb-2">
            Welcome to My Website
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4 text-lg">
            Here are some key highlights:
          </p>

          <ul className="max-w-xs mx-auto text-left text-gray-700 dark:text-gray-200 
                         text-lg space-y-2">
            <li>✔ Clean and modern UI</li>
            <li>✔ Responsive design</li>
            <li>✔ Easy to customize</li>
            <li>✔ Built using React + TailwindCSS</li>
          </ul>
        </section>

        {/* Cards Section */}
        <div className="min-h-screen bg-gray-100 dark:bg-gray-800 
                        flex flex-wrap justify-center items-center 
                        gap-6 py-10 transition-all duration-500">

          {/* Card 1 */}
          <div className="w-64 bg-white dark:bg-gray-700 p-6 rounded-2xl shadow-lg 
                          transform transition-all duration-500 
                          hover:scale-105 hover:shadow-2xl">
            <h2 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
              Card One
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              This is the first card. You can add any content here.
            </p>
          </div>

          {/* Card 2 */}
          <div className="w-64 bg-white dark:bg-gray-700 p-6 rounded-2xl shadow-lg 
                          transform transition-all duration-500 
                          hover:scale-105 hover:shadow-2xl">
            <h2 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
              Card Two
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              This is the second card. Customize it however you want.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};

export default TwoCard;
