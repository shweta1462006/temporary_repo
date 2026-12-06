
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaUserCircle,
  FaEdit,
  FaBookmark,
  FaHeart,
  FaHistory,
  FaStar,
  FaFilm,
  FaEye,
  FaPlay,
  FaTrash,
  FaLock,
  FaEnvelope,
  FaSignOutAlt,
  FaCog,
  FaCamera,
  FaCheck,
  FaPlus
} from "react-icons/fa";

export default function MyProfile({ username, setUsername }) {

  const navigate = useNavigate();

  // USER DETAILS
  const [name, setName] = useState(
    username || localStorage.getItem("username") || "User"
  );

  const email = localStorage.getItem("email") || "Not added";

  const [editMode, setEditMode] = useState(false);
  const [newName, setNewName] = useState(name);

  // MOVIE DATA (Demo data - replace with API data)
  const [watchlist, setWatchlist] = useState([
    { id: 1, title: "Inception", genre: "Sci-Fi", year: 2010, rating: 8.8, color: "purple" },
    { id: 2, title: "The Dark Knight", genre: "Action", year: 2008, rating: 9.0, color: "blue" },
    { id: 3, title: "Interstellar", genre: "Sci-Fi", year: 2014, rating: 8.7, color: "orange" },
    { id: 4, title: "Joker", genre: "Drama", year: 2019, rating: 8.4, color: "red" }
  ]);

  const [continueWatching] = useState([
    { id: 1, title: "Stranger Things", genre: "Sci-Fi", progress: 65, color: "purple" },
    { id: 2, title: "Breaking Bad", genre: "Drama", progress: 40, color: "orange" },
    { id: 3, title: "Wednesday", genre: "Mystery", progress: 80, color: "blue" }
  ]);

  const [recommended] = useState([
    { id: 1, title: "Avengers", genre: "Action", year: 2019, rating: 8.4, color: "red" },
    { id: 2, title: "The Batman", genre: "Action", year: 2022, rating: 7.8, color: "blue" },
    { id: 3, title: "Avatar", genre: "Sci-Fi", year: 2009, rating: 7.9, color: "purple" },
    { id: 4, title: "Titanic", genre: "Romance", year: 1997, rating: 7.9, color: "orange" }
  ]);

  // FAVOURITE GENRES
  const genres = [
    "Action",
    "Comedy",
    "Romance",
    "Horror",
    "Thriller",
    "Sci-Fi",
    "Drama",
    "Mystery"
  ];

  const [selectedGenres, setSelectedGenres] = useState([
    "Action",
    "Thriller",
    "Sci-Fi"
  ]);

  const toggleGenre = (genre) => {
    setSelectedGenres(prev =>
      prev.includes(genre)
        ? prev.filter(item => item !== genre)
        : [...prev, genre]
    );
  };

  // SAVE PROFILE
  const handleSaveProfile = () => {

    if (!newName.trim()) {
      alert("Please enter your name");
      return;
    }

    setName(newName.trim());
    localStorage.setItem("username", newName.trim());

    if (setUsername) {
      setUsername(newName.trim());
    }

    setEditMode(false);
    alert("Profile Updated Successfully!");
  };

  // REMOVE WATCHLIST MOVIE
  const removeMovie = (id) => {
    setWatchlist(prev => prev.filter(movie => movie.id !== id));
  };

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("username");
    localStorage.removeItem("email");

    if (setUsername) {
      setUsername("");
    }

    navigate("/login");
  };

  // MOVIE CARD
  const MovieCard = ({ movie, removable = false }) => (

    <div className="movie-card">

      <div className={`movie-poster ${movie.color}`}>

        <span className="poster-icon">
          <FaFilm />
        </span>

        <div className="poster-content">
          <span className="poster-label">MOVIEHUB</span>
          <h3>{movie.title}</h3>
          <span>{movie.genre}</span>
        </div>

        <div className="poster-overlay">
          <button
            onClick={() => navigate("/movies")}
            title="Explore movies"
          >
            <FaPlay />
          </button>
        </div>

      </div>

      <div className="movie-info">

        <h4>{movie.title}</h4>

        <div className="movie-meta">
          <span>{movie.year}</span>
          <span>
            <FaStar /> {movie.rating}
          </span>
        </div>

        {removable && (
          <button
            className="remove-movie"
            onClick={() => removeMovie(movie.id)}
          >
            <FaTrash /> Remove
          </button>
        )}

      </div>

    </div>
  );

  return (

    <div className="movie-profile-page">

      <div className="dashboard-container">

        {/* 1. PROFILE HEADER */}

        <div className="dashboard-heading">
          <div>
            <h1>My Profile</h1>
            <p>Welcome to your personal MovieHub dashboard.</p>
          </div>

          <span className="member-badge">
            <FaCheck /> Active Member
          </span>
        </div>

        <section className="user-profile-card">

          <div className="user-avatar">
            <FaUserCircle />
            <button
              className="camera-btn"
              title="Change profile picture"
              onClick={() => alert("Profile photo upload will be added soon.")}
            >
              <FaCamera />
            </button>
          </div>

          <div className="user-details">

            {editMode ? (

              <input
                className="edit-name-input"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Enter username"
              />

            ) : (

              <h2>{name}</h2>

            )}

            <p className="member-role">
              <FaFilm /> Movie Enthusiast
            </p>

            <p className="user-email">
              <FaEnvelope /> {email}
            </p>

            <p className="member-since">
              Member Since: December 2026
            </p>

          </div>

          <div className="edit-profile-actions">

            {editMode ? (

              <>
                <button
                  className="save-btn"
                  onClick={handleSaveProfile}
                >
                  <FaCheck /> Save
                </button>

                <button
                  className="cancel-btn"
                  onClick={() => {
                    setNewName(name);
                    setEditMode(false);
                  }}
                >
                  Cancel
                </button>
              </>

            ) : (

              <button
                className="edit-profile-btn"
                onClick={() => setEditMode(true)}
              >
                <FaEdit /> Edit Profile
              </button>

            )}

          </div>

        </section>


        {/* 2. MY MOVIE STATISTICS */}

        <section className="dashboard-section">

          <div className="section-heading">
            <div>
              <h2>My Movie Statistics</h2>
              <p>Your MovieHub activity overview</p>
            </div>
          </div>

          <div className="stats-grid">

            <div className="stat-card">
              <div className="stat-icon red">
                <FaEye />
              </div>
              <div>
                <h3>48</h3>
                <p>Movies Watched</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon purple">
                <FaBookmark />
              </div>
              <div>
                <h3>24</h3>
                <p>Saved Movies</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon pink">
                <FaHeart />
              </div>
              <div>
                <h3>{watchlist.length}</h3>
                <p>My Watchlist</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon yellow">
                <FaStar />
              </div>
              <div>
                <h3>15</h3>
                <p>Movies Rated</p>
              </div>
            </div>

          </div>

        </section>


        {/* 3. CONTINUE WATCHING */}

        <section className="dashboard-section">

          <div className="section-heading">
            <div>
              <h2>Continue Watching</h2>
              <p>Continue where you left off</p>
            </div>

            <button
              className="view-all-btn"
              onClick={() => navigate("/history")}
            >
              View All
            </button>
          </div>

          <div className="continue-grid">

            {continueWatching.map(movie => (

              <div className="continue-card" key={movie.id}>

                <div className={`continue-poster ${movie.color}`}>
                  <FaPlay className="continue-play" />
                  <h3>{movie.title}</h3>
                  <span>{movie.genre}</span>
                </div>

                <div className="progress-info">
                  <div className="progress-text">
                    <span>Watching Progress</span>
                    <span>{movie.progress}%</span>
                  </div>

                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{ width: `${movie.progress}%` }}
                    />
                  </div>

                  <button
                    className="continue-btn"
                    onClick={() => navigate("/movies")}
                  >
                    <FaPlay /> Continue Watching
                  </button>
                </div>

              </div>

            ))}

          </div>

        </section>


        {/* 4. FAVOURITE GENRES */}

        <section className="dashboard-section">

          <div className="section-heading">
            <div>
              <h2>My Favourite Genres</h2>
              <p>Select genres you enjoy watching</p>
            </div>
          </div>

          <div className="genre-list">

            {genres.map(genre => (

              <button
                key={genre}
                className={`genre-chip ${
                  selectedGenres.includes(genre) ? "active" : ""
                }`}
                onClick={() => toggleGenre(genre)}
              >
                {selectedGenres.includes(genre) ? (
                  <FaCheck />
                ) : (
                  <FaPlus />
                )}

                {genre}
              </button>

            ))}

          </div>

          <button
            className="save-genres-btn"
            onClick={() => alert("Favourite genres selected!")}
          >
            Save Preferences
          </button>

        </section>


        {/* 5. MY WATCHLIST */}

        <section className="dashboard-section">

          <div className="section-heading">
            <div>
              <h2>My Watchlist</h2>
              <p>Movies you want to watch later</p>
            </div>

            <button
              className="view-all-btn"
              onClick={() => navigate("/watchlist")}
            >
              View All
            </button>
          </div>

          {watchlist.length > 0 ? (

            <div className="movie-grid">

              {watchlist.map(movie => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  removable={true}
                />
              ))}

            </div>

          ) : (

            <div className="empty-watchlist">
              <FaBookmark />
              <h3>Your Watchlist is Empty</h3>
              <p>Add movies that you want to watch later.</p>

              <button onClick={() => navigate("/movies")}>
                Explore Movies
              </button>
            </div>

          )}

        </section>


        {/* 6. RECOMMENDED FOR YOU */}

        <section className="dashboard-section">

          <div className="section-heading">
            <div>
              <h2>Recommended For You</h2>
              <p>Discover movies you may enjoy</p>
            </div>

            <button
              className="view-all-btn"
              onClick={() => navigate("/popular")}
            >
              Explore More
            </button>
          </div>

          <div className="movie-grid">

            {recommended.map(movie => (
              <MovieCard key={movie.id} movie={movie} />
            ))}

          </div>

        </section>


        {/* 7. ACCOUNT & SECURITY */}

        <section className="dashboard-section">

          <div className="section-heading">
            <div>
              <h2>Account & Security</h2>
              <p>Manage your personal account</p>
            </div>
          </div>

          <div className="security-list">

            <div
              className="security-item"
              onClick={() => navigate("/settings")}
            >
              <FaCog />
              <div>
                <h4>Account Settings</h4>
                <p>Update your account information</p>
              </div>
              <span>›</span>
            </div>

            <div
              className="security-item"
              onClick={() => navigate("/settings")}
            >
              <FaLock />
              <div>
                <h4>Change Password</h4>
                <p>Keep your account secure</p>
              </div>
              <span>›</span>
            </div>

            <div
              className="security-item"
              onClick={() => navigate("/privacy")}
            >
              <FaHistory />
              <div>
                <h4>Privacy & Security</h4>
                <p>Manage your privacy preferences</p>
              </div>
              <span>›</span>
            </div>

            <div
              className="security-item logout-item"
              onClick={handleLogout}
            >
              <FaSignOutAlt />
              <div>
                <h4>Logout</h4>
                <p>Sign out from your MovieHub account</p>
              </div>
              <span>›</span>
            </div>

          </div>

        </section>

      </div>


      {/* CSS IN SAME FILE */}

      <style>{`

        * {
          box-sizing: border-box;
        }

        .movie-profile-page {
          min-height: 100vh;
          background: #080910;
          color: white;
          padding: 45px 20px;
        }

        .dashboard-container {
          max-width: 1150px;
          margin: auto;
        }

        .dashboard-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          margin-bottom: 28px;
        }

        .dashboard-heading h1 {
          font-size: 32px;
          font-weight: 800;
        }

        .dashboard-heading p,
        .section-heading p {
          color: #9296a8;
          margin-top: 7px;
        }

        .member-badge {
          background: #182f27;
          color: #5be0a0;
          padding: 9px 14px;
          border-radius: 25px;
          font-size: 13px;
        }

        .user-profile-card {
          display: flex;
          align-items: center;
          gap: 25px;
          padding: 30px;
          background: linear-gradient(120deg,#191c2b,#24283a);
          border: 1px solid #303449;
          border-radius: 16px;
          margin-bottom: 38px;
        }

        .user-avatar {
          position: relative;
          font-size: 85px;
          color: #e50914;
        }

        .camera-btn {
          position: absolute;
          right: 0;
          bottom: 5px;
          background: #e50914;
          border: 2px solid #191c2b;
          color: white;
          width: 30px;
          height: 30px;
          border-radius: 50%;
          cursor: pointer;
        }

        .user-details {
          flex: 1;
          min-width: 0;
        }

        .user-details h2 {
          font-size: 26px;
          margin-bottom: 10px;
        }

        .user-details p {
          color: #aeb2c2;
          font-size: 14px;
          margin-top: 8px;
          overflow-wrap: anywhere;
        }

        .member-role svg,
        .user-email svg {
          color: #e50914;
          margin-right: 7px;
        }

        .member-since {
          font-size: 12px !important;
        }

        .edit-profile-btn,
        .save-btn {
          background: #e50914;
          color: white;
          border: none;
          padding: 11px 17px;
          border-radius: 7px;
          cursor: pointer;
        }

        .cancel-btn {
          background: #34384a;
          color: white;
          border: none;
          padding: 11px 15px;
          border-radius: 7px;
          cursor: pointer;
        }

        .edit-profile-actions {
          display: flex;
          gap: 8px;
        }

        .edit-name-input {
          background: #111421;
          color: white;
          border: 1px solid #e50914;
          padding: 10px;
          border-radius: 7px;
          outline: none;
        }

        .dashboard-section {
          margin-bottom: 40px;
        }

        .section-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          margin-bottom: 20px;
        }

        .section-heading h2 {
          font-size: 22px;
          font-weight: 700;
        }

        .section-heading p {
          font-size: 13px;
        }

        .view-all-btn {
          background: transparent;
          border: none;
          color: #ff555f;
          cursor: pointer;
          font-size: 14px;
          font-weight: 600;
        }

        /* STATISTICS */

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4,1fr);
          gap: 17px;
        }

        .stat-card {
          display: flex;
          align-items: center;
          gap: 15px;
          background: #191c29;
          border: 1px solid #292d40;
          border-radius: 12px;
          padding: 22px 15px;
        }

        .stat-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 48px;
          height: 48px;
          border-radius: 10px;
          font-size: 21px;
          flex-shrink: 0;
        }

        .stat-icon.red {
          background: #43232b;
          color: #ff5965;
        }

        .stat-icon.purple {
          background: #30264c;
          color: #bb91ff;
        }

        .stat-icon.pink {
          background: #482537;
          color: #ff6a9c;
        }

        .stat-icon.yellow {
          background: #443923;
          color: #ffcc62;
        }

        .stat-card h3 {
          font-size: 25px;
        }

        .stat-card p {
          color: #a1a5b4;
          font-size: 12px;
          margin-top: 4px;
        }

        /* CONTINUE WATCHING */

        .continue-grid {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 20px;
        }

        .continue-card {
          background: #191c29;
          border: 1px solid #292d40;
          border-radius: 12px;
          overflow: hidden;
        }

        .continue-poster {
          height: 155px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          position: relative;
          text-align: center;
        }

        .continue-poster h3 {
          font-size: 22px;
          margin: 10px;
        }

        .continue-poster span {
          font-size: 12px;
        }

        .continue-poster.purple,
        .movie-poster.purple {
          background: linear-gradient(140deg,#36205d,#171d42,#080910);
        }

        .continue-poster.orange,
        .movie-poster.orange {
          background: linear-gradient(140deg,#84431e,#38251d,#080910);
        }

        .continue-poster.blue,
        .movie-poster.blue {
          background: linear-gradient(140deg,#154e77,#192d4a,#080910);
        }

        .movie-poster.red {
          background: linear-gradient(140deg,#792a35,#381b2a,#080910);
        }

        .continue-play {
          font-size: 24px;
          color: #ff515d;
        }

        .progress-info {
          padding: 15px;
        }

        .progress-text {
          display: flex;
          justify-content: space-between;
          color: #aaa;
          font-size: 12px;
          margin-bottom: 9px;
        }

        .progress-track {
          height: 6px;
          background: #34384a;
          border-radius: 10px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: #e50914;
          border-radius: 10px;
        }

        .continue-btn {
          background: transparent;
          border: none;
          color: white;
          margin-top: 14px;
          cursor: pointer;
        }

        .continue-btn svg {
          color: #ff515d;
          margin-right: 7px;
        }

        /* GENRES */

        .genre-list {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }

        .genre-chip {
          display: flex;
          align-items: center;
          gap: 8px;
          background: #191c29;
          border: 1px solid #373b50;
          border-radius: 25px;
          color: #c4c6d0;
          padding: 11px 18px;
          cursor: pointer;
          transition: 0.2s;
        }

        .genre-chip.active {
          background: #e50914;
          border-color: #e50914;
          color: white;
        }

        .save-genres-btn {
          background: #e50914;
          color: white;
          border: none;
          padding: 11px 20px;
          border-radius: 7px;
          margin-top: 20px;
          cursor: pointer;
        }

        /* MOVIES */

        .movie-grid {
          display: grid;
          grid-template-columns: repeat(4,1fr);
          gap: 20px;
        }

        .movie-card {
          background: #191c29;
          border: 1px solid #292d40;
          border-radius: 12px;
          overflow: hidden;
        }

        .movie-poster {
          height: 230px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .poster-icon {
          position: absolute;
          top: 15px;
          left: 15px;
          color: #ffffff80;
          font-size: 22px;
        }

        .poster-content {
          text-align: center;
          padding: 15px;
        }

        .poster-label {
          color: #ff646e;
          letter-spacing: 3px;
          font-size: 10px;
        }

        .poster-content h3 {
          font-size: 23px;
          margin: 12px 0;
        }

        .poster-content span:last-child {
          color: #c2c5d1;
          font-size: 12px;
        }

        .poster-overlay {
          position: absolute;
          inset: 0;
          background: #0009;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: 0.3s;
        }

        .movie-card:hover .poster-overlay {
          opacity: 1;
        }

        .poster-overlay button {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: #e50914;
          border: none;
          color: white;
          cursor: pointer;
        }

        .movie-info {
          padding: 13px;
        }

        .movie-info h4 {
          font-size: 15px;
          margin-bottom: 10px;
        }

        .movie-meta {
          display: flex;
          justify-content: space-between;
          color: #aaa;
          font-size: 12px;
        }

        .movie-meta svg {
          color: #ffca55;
        }

        .remove-movie {
          display: flex;
          align-items: center;
          gap: 7px;
          background: transparent;
          border: none;
          color: #ff5965;
          margin-top: 13px;
          cursor: pointer;
          font-size: 12px;
        }

        .empty-watchlist {
          background: #191c29;
          text-align: center;
          padding: 45px 20px;
          border-radius: 12px;
          color: #aaa;
        }

        .empty-watchlist > svg {
          font-size: 40px;
          color: #e50914;
          margin-bottom: 15px;
        }

        .empty-watchlist h3 {
          color: white;
          margin-bottom: 8px;
        }

        .empty-watchlist button {
          margin-top: 18px;
          padding: 11px 20px;
          background: #e50914;
          border: none;
          color: white;
          border-radius: 7px;
          cursor: pointer;
        }

        /* ACCOUNT & SECURITY */

        .security-list {
          background: #191c29;
          border: 1px solid #292d40;
          border-radius: 12px;
          padding: 8px 18px;
        }

        .security-item {
          display: flex;
          align-items: center;
          gap: 17px;
          padding: 19px 10px;
          border-bottom: 1px solid #303448;
          cursor: pointer;
        }

        .security-item:last-child {
          border-bottom: none;
        }

        .security-item > svg {
          font-size: 21px;
          color: #ff515d;
        }

        .security-item div {
          flex: 1;
        }

        .security-item h4 {
          font-size: 15px;
        }

        .security-item p {
          font-size: 12px;
          color: #9296a8;
          margin-top: 5px;
        }

        .security-item > span {
          color: #aaa;
          font-size: 25px;
        }

        .security-item:hover h4 {
          color: #ff5965;
        }

        .logout-item > svg,
        .logout-item h4 {
          color: #ff515d;
        }

        /* RESPONSIVE */

        @media (max-width: 900px) {

          .stats-grid {
            grid-template-columns: repeat(2,1fr);
          }

          .movie-grid {
            grid-template-columns: repeat(2,1fr);
          }

          .continue-grid {
            grid-template-columns: repeat(2,1fr);
          }

        }

        @media (max-width: 600px) {

          .movie-profile-page {
            padding: 25px 12px;
          }

          .dashboard-heading {
            align-items: flex-start;
            flex-direction: column;
          }

          .dashboard-heading h1 {
            font-size: 26px;
          }

          .user-profile-card {
            flex-direction: column;
            text-align: center;
            padding: 22px 15px;
          }

          .stats-grid {
            grid-template-columns: repeat(2,1fr);
            gap: 10px;
          }

          .stat-card {
            flex-direction: column;
            text-align: center;
            padding: 15px 8px;
          }

          .continue-grid {
            grid-template-columns: 1fr;
          }

          .movie-grid {
            grid-template-columns: repeat(2,1fr);
            gap: 10px;
          }

          .movie-poster {
            height: 185px;
          }

          .movie-info h4 {
            font-size: 13px;
          }

          .section-heading h2 {
            font-size: 19px;
          }

          .edit-profile-actions {
            justify-content: center;
          }

        }

      `}</style>

    </div>
  );
}
