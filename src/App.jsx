import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.body.style.backgroundColor = darkMode ? "rgb(2 2 27)" : "#f8f9fa";
    document.body.style.color = darkMode ? "#ffffff" : "#000000";
    document.body.style.transition = "background-color 0.2s ease"; // Optional: smooth transition
  }, [darkMode]);

  return (
    <div
    >
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <Home darkMode={darkMode} />
    </div>
  );
}

export default App;
