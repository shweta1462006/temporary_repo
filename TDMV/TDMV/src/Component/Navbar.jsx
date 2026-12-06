
import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaUserCircle,
  FaChevronDown,
  FaUser,
  FaCog,
  FaBookmark,
  FaHeart,
  FaHistory,
  FaBell,
  FaShieldAlt,
  FaQuestionCircle,
  FaSignOutAlt
} from "react-icons/fa";
import "./navbar.css";

export default function Navbar({ username, setUsername }) {

  const [showProfile, setShowProfile] = useState(false);
  const profileRef = useRef(null);
  const navigate = useNavigate();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setShowProfile(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("username");
    setUsername("");
    setShowProfile(false);
    navigate("/login");
  };

  const profileMenu = [
    { name: "My Profile", icon: <FaUser />, path: "/profile" },
    { name: "Account Settings", icon: <FaCog />, path: "/settings" },
    // { name: "My Bookmarks", icon: <FaBookmark />, path: "/bookmarks" },
    { name: "My Watchlist", icon: <FaHeart />, path: "/watchlist" },
    { name: "Watch History", icon: <FaHistory />, path: "/history" },
    { name: "Notifications", icon: <FaBell />, path: "/notifications" },
    { name: "Privacy & Security", icon: <FaShieldAlt />, path: "/privacy" },
    { name: "Help & Support", icon: <FaQuestionCircle />, path: "/help" }
  ];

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

          <li><Link to="/">Home</Link></li>
          <li><Link to="/Shows">Shows</Link></li>
          <li><Link to="/movies">Movies</Link></li>
          <li><Link to="/tvshows">TV Shows</Link></li>
          <li><Link to="/popular">Popular</Link></li>
          <li><Link to="/toprated">Top Rated</Link></li>

          {username && (
            <li><Link to="/bookmarks">Bookmarks</Link></li>
          )}

        </ul>

        {/* Right Section */}
        <div className="right-section">

          {username ? (

            <div className="profile-wrapper" ref={profileRef}>

              {/* Profile Button */}
              <button
                className="profile-button"
                onClick={() => setShowProfile(!showProfile)}
              >
                <FaUserCircle className="profile-icon" />

                <span className="profile-username">
                  {username}
                </span>

                <FaChevronDown
                  className={`profile-arrow ${showProfile ? "rotate" : ""}`}
                />
              </button>

              {/* Profile Dropdown */}
              {showProfile && (

                <div className="profile-dropdown">

                  <div className="profile-header">
                    <FaUserCircle className="header-user-icon" />

                    <div>
                      <h3>{username}</h3>
                      <p>MovieHub Member</p>
                    </div>
                  </div>

                  <div className="dropdown-divider"></div>

                  <div className="profile-menu">

                    {profileMenu.map((item, index) => (
                      <Link
                        to={item.path}
                        key={index}
                        className="profile-menu-item"
                        onClick={() => setShowProfile(false)}
                      >
                        <span>{item.icon}</span>
                        {item.name}
                      </Link>
                    ))}

                  </div>

                  <div className="dropdown-divider"></div>

                  <button
                    className="dropdown-logout"
                    onClick={handleLogout}
                  >
                    <FaSignOutAlt />
                    Logout
                  </button>

                </div>
              )}

            </div>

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
