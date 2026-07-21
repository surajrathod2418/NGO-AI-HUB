import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaHandsHelping, FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="logo">
        <FaHandsHelping className="logo-icon" />
        <Link to="/" className="brand">
          NGO AI HUB
        </Link>
      </div>

      <button
        className="nav-toggle"
        onClick={() => setMenuOpen((current) => !current)}
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </button>

      <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
        <NavLink to="/" onClick={() => setMenuOpen(false)}>
          Home
        </NavLink>
        <NavLink to="/ngos" onClick={() => setMenuOpen(false)}>
          NGOs
        </NavLink>
        <NavLink to="/dashboard" onClick={() => setMenuOpen(false)}>
          Dashboard
        </NavLink>
        <NavLink to="/volunteers" onClick={() => setMenuOpen(false)}>
          Volunteers
        </NavLink>
        <NavLink to="/login" onClick={() => setMenuOpen(false)}>
          Login
        </NavLink>
      </nav>

      <Link to="/register-ngo" className="register-btn">
        Register NGO
      </Link>
    </header>
  );
}

export default Navbar;