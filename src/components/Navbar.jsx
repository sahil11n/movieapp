
import React from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";

const Navbar = ({ darkMode, setDarkMode }) => {
  const toggleMode = () => setDarkMode(!darkMode);

  return (
    <nav
      className={`navbar navbar-expand-lg ${
        darkMode ? "navbar-dark" : "navbar-light bg-body-secondary"
      }`}
      style={{
        backgroundColor: darkMode ? "#030313" : "",
        height: "62px",
      }}
    >
      <div className="container-fluid d-flex align-items-center justify-content-between">
        <h3 className="navbar-brand mb-0">
          <span className="badge text-bg-danger fs-5">Movie</span>Mania
        </h3>

        <div className="d-flex align-items-center gap-4">
          <Link className={`nav-link ${darkMode ? "text-white" : "text-dark"}`} to="/">Home</Link>
          <Link className={`nav-link ${darkMode ? "text-white" : "text-dark"}`} to="/favorites">Favorites</Link>

          <label className="custom-toggle-switch">
  <input
    type="checkbox"
    checked={darkMode}
    onChange={toggleMode}
  />
  <span className="slider">
    <div className="icon-container">
      <i className={`bi ${darkMode ? "bi-moon-fill" : "bi-sun-fill"}`}></i>
    </div>
  </span>
</label>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
