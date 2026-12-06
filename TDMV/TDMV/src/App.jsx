import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./Pages/Home.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import MovieDetails from "./Pages/MovieDetailPage.jsx";
import Navbar from "./Component/Navbar.jsx";
import NetflixRow from "./Pages/NetflixRow.jsx";
import WhistedCard from "./Component/WhistedCard.jsx";
import Login from "./Authentication/login_Page.jsx";
import Register from "./Authentication/Register_Page.jsx";
import DiscoverPage from "./Pages/DiscoverPage.jsx";
import Home2 from "./Pages/Home2.jsx";
import Back_vid from "./Component/Back_vid.jsx";
import Shows from "./Pages/Shows.jsx";
import Moviepage from "./Pages/Moviepage.jsx";
import UserProfile from "./Logged_User/userProfile.jsx";
import Bookmark from "./Pages/bookmark.jsx";
import Booking from "./Pages/booking.jsx";

export default function App() {

  const [username, setUsername] = useState(
    localStorage.getItem("username") || ""
  );

  return (
    <>
      {/* Navbar me username pass karo */}
 <Navbar username={username} setUsername={setUsername} />
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/" element={<Home2 />} />
        <Route path="/back" element={<Back_vid />} />
        <Route path="/shows" element={<Shows />} />
        <Route path="/bookmarks" element={<Bookmark />} />

        <Route path="/movie/:id" element={<MovieDetails  />} />
        <Route path="/movies" element={<Moviepage />} />
        <Route path="/profile" element={<UserProfile    username={username}
      setUsername={setUsername} />} />
        <Route path="/discover" element={<DiscoverPage />} />
        <Route path="/booking/:id" element={<Booking />} />


        <Route
          path="/login"
          element={<Login setUsername={setUsername} />}
        />
        <Route path="/net" element={<NetflixRow

    heading="New on Netflix"
/>}/>

        <Route path="/register" element={<Register />} />
      </Routes>
    </>
  );
}