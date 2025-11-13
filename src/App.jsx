import { useState, useEffect } from 'react'
import './App.css'

function App() {
 const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-theme");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark-theme");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <div className="app">
      {/* Toggle Button */}
      <div className="toggle-container">
        <button
          className={`toggle-btn ${darkMode ? "dark" : "light"}`}
          onClick={() => setDarkMode(!darkMode)}
        >
          <span className="icon">{darkMode ? "🌙" : "☀️"}</span>
          <span className="label">{darkMode ? "Dark Mode" : "Light Mode"}</span>
        </button>
      </div>

      {/* Themed Card */}
      <div className={`card ${darkMode ? "dark-card" : "light-card"}`}>
        <h2 className="card-title">
          {darkMode ? "Dark Theme Card" : "Light Theme Card"}
        </h2>
        <p className="card-text">
          {darkMode
            ? "You’re viewing this in dark mode. The background, text, and shadows adapt automatically."
            : "You’re viewing this in light mode. It’s clean, bright, and easy on the eyes."}
        </p>
        <button className="card-btn">Learn More</button>
      </div>
    </div>
  );
}

export default App
