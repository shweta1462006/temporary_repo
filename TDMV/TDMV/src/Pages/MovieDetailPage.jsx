
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

export default function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookmarked, setBookmarked] = useState(false);
  const [error, setError] = useState("");

  const [username] = useState(() => {
  return localStorage.getItem("username") || "Guest";
});

  // Fetch Movie
  useEffect(() => {
    let active = true;

    setLoading(true);
    setError("");
    setMovie(null);

    axios
      .get(`http://localhost:3000/movie/${id}`)
      .then((res) => {
        if (active) setMovie(res.data);
      })
      .catch((err) => {
        console.log(err);
        if (active) setError("Unable to load movie details.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  // Check Bookmark
// Check Bookmark from Backend
useEffect(() => {
  const checkBookmark = async () => {
    if (!username) {
      setBookmarked(false);
      return;
    }

    try {
      const res = await axios.get(
        `http://localhost:3000/movie/bookmarked/${id}`,
        {
          params: { username }
        }
      );

      setBookmarked(res.data.bookmarked);

    } catch (error) {
      console.log("Bookmark Check Error:", error);
      setBookmarked(false);
    }
  };

  checkBookmark();
}, [id, username]);
  // Bookmark Function
const handleBookmark = async () => {
  if (!username) {
    alert("Please Login First!");
    navigate("/login");
    return;
  }

  try {
    if (bookmarked) {
      // Remove Bookmark
      await axios.delete(
        `http://localhost:3000/bookmarked/${id}`,
        {
          data: { username }
        }
      );

      setBookmarked(false);
      alert("Movie Removed from Wishlist!");

    } else {
      // Add Bookmark
      await axios.post(
        `http://localhost:3000/bookmarked/${id}`,
        {
          username: username,
          movie: movie
        }
      );

      setBookmarked(true);
      alert("Movie Added to Wishlist!");
    }

  } catch (error) {
    console.log("Bookmark Error:", error);
    alert(error.response?.data?.message || "Bookmark Failed!");
  }
};
  // Loading
  if (loading) {
    return (
      <div className="min-h-screen bg-[#080B14] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#8B5CF6] border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-slate-400 mt-5 tracking-wider">
            Loading Movie Details...
          </p>
        </div>
      </div>
    );
  }

  // Error
  if (error || !movie) {
    return (
      <div className="min-h-screen bg-[#080B14] flex flex-col items-center justify-center text-white">
        <h2 className="text-3xl font-bold">
          {error || "Movie Not Found"}
        </h2>

        <button
          onClick={() => navigate(-1)}
          className="mt-6 bg-[#8B5CF6] hover:bg-[#7C3AED] px-7 py-3 rounded-xl"
        >
          Go Back
        </button>
      </div>
    );
  }

  // Poster
  let posterUrl;

  if (movie.poster_path) {
    posterUrl = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;
  } else {
    posterUrl = "https://placehold.co/500x750?text=No+Poster";
  }

  // Backdrop
  let backdropUrl;

  if (movie.backdrop_path) {
    backdropUrl = `https://image.tmdb.org/t/p/original${movie.backdrop_path}`;
  } else {
    backdropUrl = posterUrl;
  }

  // Runtime
  let runtimeText = "N/A";

  if (movie.runtime) {
    const hours = Math.floor(movie.runtime / 60);
    const minutes = movie.runtime % 60;
    runtimeText = `${hours}h ${minutes}m`;
  }

  // Release Date
  let releaseDate = "N/A";

  if (movie.release_date) {
    releaseDate = new Date(
      movie.release_date + "T00:00:00"
    ).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  }

  // Currency
  const formatMoney = (amount) => {
    if (!amount) return "Not Available";

    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0
    }).format(amount);
  };

  // Reusable information card
  const infoCard = (label, value, color = "text-white") => (
    <div className="bg-[#141A29] border border-white/[0.06] rounded-2xl p-5 hover:border-[#8B5CF6]/40 transition duration-300">
      <p className="text-slate-400 text-sm">{label}</p>
      <h3 className={`text-lg font-semibold mt-2 ${color}`}>
        {value}
      </h3>
    </div>
  );

  return (

<div className="min-h-screen bg-[#080B14] text-white">

  {/* HERO SECTION */}

  <section className="relative overflow-hidden">

    {/* Background Image */}
    <img
      src={backdropUrl}
      alt={movie.title || "Movie backdrop"}
      className="absolute inset-0 w-full h-full object-cover"
    />

    {/* Overlay */}
    <div className="absolute inset-0 bg-[#080B14]/85"></div>

    <div className="absolute inset-0 bg-gradient-to-t from-[#080B14] via-transparent to-[#080B14]/50"></div>

    {/* Main Grid */}
    <div className="relative m-2 max-w-7xl mx-auto px-5 md:px-8 py-16">

      <div className="grid grid-cols-1 md:grid-cols-[280px_minmax(0,1fr)] lg:grid-cols-[320px_minmax(0,1fr)] gap-8 lg:gap-12 items-start">

        {/* POSTER COLUMN */}

        <div className="w-full max-w-[320px] mx-auto md:mx-0">

          <img
            src={posterUrl}
            alt={movie.title || "Movie poster"}
            className="w-full rounded-2xl shadow-2xl shadow-black/60 border border-white/10"
          />

        </div>

        {/* MOVIE DETAILS COLUMN */}

        <div className="grid grid-cols-1 gap-6">

          {/* Title and Tagline */}

          <div className="space-y-4">

         

            <h1 className="text-4xl lg:text-6xl font-extrabold leading-tight">
              {movie.title || movie.original_title}
            </h1>

            {movie.tagline && (
              <p className="text-slate-400 text-lg italic">
                "{movie.tagline}"
              </p>
            )}

          </div>

          {/* Rating and Movie Meta Grid */}

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">

            <div className="bg-[#141A29] border border-white/5 rounded-xl p-4">
              <p className="text-slate-500 text-xs">Rating</p>
              <p className="text-[#FBBF24] font-bold text-xl mt-2">
                ★ {movie.vote_average?.toFixed(1) ?? "N/A"}
              </p>
            </div>

            <div className="bg-[#141A29] border border-white/5 rounded-xl p-4">
              <p className="text-slate-500 text-xs">Total Votes</p>
              <p className="font-bold text-xl mt-2">
                {movie.vote_count?.toLocaleString("en-US") ?? "N/A"}
              </p>
            </div>

            <div className="bg-[#141A29] border border-white/5 rounded-xl p-4">
              <p className="text-slate-500 text-xs">Release Date</p>
              <p className="font-semibold text-sm mt-2">
                {releaseDate}
              </p>
            </div>

            <div className="bg-[#141A29] border border-white/5 rounded-xl p-4">
              <p className="text-slate-500 text-xs">Runtime</p>
              <p className="font-semibold text-lg mt-2">
                {runtimeText}
              </p>
            </div>

          </div>

          {/* Genres */}

          <div className="grid grid-cols-1 gap-3">

            <h2 className="text-lg font-bold">
              Genres
            </h2>

            <div className="flex flex-wrap gap-3">

              {movie.genres?.map((genre) => (
                <span
                  key={genre.id}
                  className="bg-[#8B5CF6]/10 border border-[#8B5CF6]/40 text-[#C4B5FD] px-5 py-2 rounded-full text-sm"
                >
                  {genre.name}
                </span>
              ))}

            </div>

          </div>

          {/* Storyline */}

          <div className="bg-[#141A29]/90 border border-white/5 rounded-2xl p-6">

            <h2 className="text-xl font-bold mb-3">
              Storyline
            </h2>

            <p className="text-slate-300 leading-8 text-sm md:text-base">
              {movie.overview || "No story description available."}
            </p>

          </div>

          {/* Action Buttons */}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <button
              onClick={handleBookmark}
              className="w-full bg-[#141A29] border border-[#8B5CF6]/50 hover:bg-[#20283B] px-6 py-4 rounded-xl font-semibold transition"
            >
              {bookmarked ? "♥ Bookmarked" : "♡ Bookmark"}
            </button>

            <button
              onClick={() => navigate(`/booking/${movie.id}`)}
              className="w-full bg-[#8B5CF6] hover:bg-[#7C3AED] px-6 py-4 rounded-xl font-semibold shadow-lg shadow-purple-900/20 transition"
            >
              🎟 Book Tickets
            </button>

          </div>

          {/* External Links */}

          <div className="flex flex-wrap gap-6 text-sm">

            {movie.homepage && (
              <a
                href={movie.homepage}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#22D3EE] hover:text-white transition"
              >
                Official Website ↗
              </a>
            )}

            {movie.imdb_id && (
              <a
                href={`https://www.imdb.com/title/${movie.imdb_id}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FBBF24] hover:text-white transition"
              >
                IMDb ↗
              </a>
            )}

          </div>

        </div>
      </div>
    </div>
  </section>

  {/* PRODUCTION COMPANIES */}

  {movie.production_companies?.length > 0 && (

    <section className="max-w-7xl mx-auto px-5 md:px-8 py-14">

     

      {/* Company Grid */}

    </section>

  )}

</div>
  );
}