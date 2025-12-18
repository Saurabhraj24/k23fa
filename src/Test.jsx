import React, { useState } from 'react';

function State() {
  const [page, setPage] = useState("home");

  return (
    <div>
      <button onClick={() => setPage("home")}>Home</button>
      <button onClick={() => setPage("about")}>About</button>
      <button onClick={() => setPage("contact")}>Contact</button>

      <div>
        {page === "home" && <p>This is Home Page</p>}
        {page === "about" && <p>This is About Page</p>}
        {page === "contact" && <p>This is Contact Page</p>}
      </div>
    </div>
  );
}

export default ;
