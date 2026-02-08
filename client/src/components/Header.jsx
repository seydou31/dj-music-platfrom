import { useState, useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import "../blocks/header.css";

function Header({ onLoginClick }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isLoggedIn, handleLogout } = useContext(AuthContext);
  const location = useLocation();

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/music", label: "Music" },
    { path: "/events", label: "Events" },
    { path: "/artists", label: "Artists" },
    { path: "/dj-services", label: "DJ Services" },
    { path: "/live", label: "Live" },
  ];

  return (
    <header className="header">
      <div className="header__container">
        <Link to="/" className="header__logo">
          DJ Platform
        </Link>

        <button
          className={`header__burger ${menuOpen ? "header__burger_active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`header__nav ${menuOpen ? "header__nav_open" : ""}`}>
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`header__link ${location.pathname === link.path ? "header__link_active" : ""}`}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          {isLoggedIn ? (
            <>
              <Link
                to="/admin"
                className="header__link"
                onClick={() => setMenuOpen(false)}
              >
                Dashboard
              </Link>
              <button className="header__btn header__btn_logout" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <button className="header__btn" onClick={onLoginClick}>
              Admin
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Header;
