import { useState } from "react";
import { NavLink } from "react-router-dom";

function Navbar({ darkMode, toggleDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navClass = ({ isActive }) =>
    isActive ? "nav-link active" : "nav-link";

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="navbar-container">

        <NavLink to="/" className="brand" onClick={closeMenu}>
          <img
            src="/logo/cash-logo.png"
            alt="CASH Empowerment Association"
            className="brand-logo"
          />

          <div className="brand-text">
            <span className="brand-name">
              CASH EMPOWERMENT
            </span>

            <span className="brand-subtitle">
              ASSOCIATION
            </span>
          </div>
        </NavLink>

        <nav className={`main-nav ${menuOpen ? "mobile-open" : ""}`}>

          <NavLink to="/" className={navClass} end onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/about" className={navClass} onClick={closeMenu}>
            About
          </NavLink>

          <NavLink to="/our-work" className={navClass} onClick={closeMenu}>
            Our Work
          </NavLink>

          <NavLink to="/activities" className={navClass} onClick={closeMenu}>
            Activities
          </NavLink>

          <NavLink to="/gallery" className={navClass} onClick={closeMenu}>
            Gallery
          </NavLink>

          <NavLink to="/videos" className={navClass} onClick={closeMenu}>
            Videos
          </NavLink>

          <NavLink to="/get-involved" className={navClass} onClick={closeMenu}>
            Get Involved
          </NavLink>

          <NavLink to="/contact" className={navClass} onClick={closeMenu}>
            Contact
          </NavLink>

        </nav>

        <div className="navbar-actions">

          <button
            type="button"
            className="theme-toggle"
            onClick={toggleDarkMode}
            aria-label={
              darkMode
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
          >
            <span className="theme-icon">
              {darkMode ? "☀️" : "🌙"}
            </span>

            <span className="theme-label">
              {darkMode ? "Light" : "Dark"}
            </span>
          </button>

          <NavLink
            to="/donate"
            className="support-button"
            onClick={closeMenu}
          >
            <span>♡</span>
            Support Us
          </NavLink>

        </div>

        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

      </div>
    </header>
  );
}

export default Navbar;