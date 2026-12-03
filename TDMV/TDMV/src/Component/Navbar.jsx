import React from "react";
import { Link } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import "./navbar.css";

export default function Navbar({ username, setUsername }) {
  const handleLogout = () => {
    localStorage.removeItem("username");
    setUsername("");
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <Link to="/" className="logo">
          <span className="logo-icon">🎬</span>
          <span className="logo-text">MovieHub</span>
        </Link>

        {/* Navigation Links */}
        <ul className="nav-links">

          <li>
            <Link to="/">Home</Link>
          </li>

          <li>
            <Link to="/Shows">Shows</Link>
          </li>

          <li>
            <Link to="/movies">Movies</Link>
          </li>

          <li>
            <Link to="/tvshows">TV Shows</Link>
          </li>

          <li>
            <Link to="/popular">Popular</Link>
          </li>

          <li>
            <Link to="/toprated">Top Rated</Link>
          </li>

          {username && (
            <li>
              <Link to="/bookmarks">Bookmarks</Link>
            </li>
          )}

        </ul>

        {/* Right Section */}

        <div className="right-section">

          {username ? (
            <>
              <div className="user-info">
                <FaUserCircle size={28} />
                <span>{username.slice(0,5)}</span>
              </div>

              <button
                className="logout-btn"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="login-btn">
                Login
              </Link>

              <Link to="/register" className="register-btn">
                Register
              </Link>
            </>
          )}

        </div>

      </div>
    </nav>
  );
}