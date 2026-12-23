import { NavLink } from "react-router-dom";

function Navbar({ darkMode, toggleDarkMode }) {
  const navClass = ({ isActive }) =>
    isActive ? "nav-link active" : "nav-link";

  return (
    <header className="site-header">
      <div className="navbar-container">

        <NavLink to="/" className="brand">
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


        <nav className="main-nav">

          <NavLink
            to="/"
            className={navClass}
            end
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            className={navClass}
          >
            About
          </NavLink>

          <NavLink
            to="/our-work"
            className={navClass}
          >
            Our Work
          </NavLink>

          <NavLink
            to="/activities"
            className={navClass}
          >
            Activities
          </NavLink>

          <NavLink
            to="/gallery"
            className={navClass}
          >
            Gallery
          </NavLink>
                    <NavLink
            to="/videos"
            className={navClass}
          >
            Videos
          </NavLink>

          <NavLink
            to="/get-involved"
            className={navClass}
          >
            Get Involved
          </NavLink>

          <NavLink
            to="/contact"
            className={navClass}
          >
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
          >
            <span>♡</span>
            Support Us
          </NavLink>

        </div>

      </div>
    </header>
  );
}

export default Navbar;