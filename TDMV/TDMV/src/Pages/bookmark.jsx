
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Bookmark() {
  const navigate = useNavigate();

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Logged-in username
  const username = localStorage.getItem("username");

  // Fetch bookmarked movies
  useEffect(() => {
    const getBookmarks = async () => {
      try {
        if (!username) {
          setError("Please login to see your wishlist.");
          setLoading(false);
          return;
        }

        const response = await axios.get(
          "http://localhost:3000/bookmark",
          {
            params: {
              username: username
            }
          }
        );

        setMovies(response.data.data || []);
      } catch (error) {
        console.log("Bookmark Fetch Error:", error);

        setError(
          error.response?.data?.message || "Failed to load wishlist."
        );
      } finally {
        setLoading(false);
      }
    };

    getBookmarks();
  }, [username]);

  // Loading UI
  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B0F1A] flex items-center justify-center">
        <h2 className="text-white text-xl animate-pulse">
          Loading your wishlist...
        </h2>
      </div>
    );
  }

  // Error UI
  if (error) {
    return (
      <div className="min-h-screen bg-[#0B0F1A] flex flex-col items-center justify-center gap-4">
        <h2 className="text-red-400 text-xl">{error}</h2>

        {!username && (
          <button
            onClick={() => navigate("/login")}
            className="px-6 py-3 rounded-xl bg-purple-600 text-white"
          >
            Login Now
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0F1A] px-5 sm:px-8 lg:px-14 py-12">

      {/* Heading */}
      <div className="mb-10">
        <p className="text-purple-400 uppercase tracking-[4px] text-sm font-semibold">
          Your Collection
        </p>

        <h1 className="text-white text-3xl sm:text-4xl font-bold mt-3">
          My Wishlist
          <span className="text-purple-500 ml-3">♥</span>
        </h1>

        <p className="text-gray-400 mt-3">
          All your favourite movies in one place.
        </p>
      </div>

      {/* Empty Wishlist */}
      {movies.length === 0 ? (
        <div className="min-h-[350px] flex flex-col items-center justify-center text-center">
          <div className="text-6xl mb-5">🎬</div>

          <h2 className="text-white text-2xl font-bold">
            Your Wishlist is Empty
          </h2>

          <p className="text-gray-400 mt-3">
            You haven't bookmarked any movies yet.
          </p>

          <button
            onClick={() => navigate("/")}
            className="mt-6 px-7 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold hover:opacity-90 transition"
          >
            Explore Movies
          </button>
        </div>
      ) : (

        <>
          <p className="text-gray-400 mb-6">
            {movies.length} movies saved in your wishlist
          </p>

          {/* Movie Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 lg:gap-7">

            {movies.map((item) => {
              const movie = item.movie;

              return (
                <div
                  key={item._id}
                  className="group bg-[#141A29] rounded-2xl overflow-hidden border border-white/10 hover:border-purple-500/70 shadow-lg hover:shadow-purple-900/30 transition-all duration-300 hover:-translate-y-2"
                >

                  {/* Poster */}
                  <div className="relative overflow-hidden">

                    <img
                      src={
                        movie.poster_path
                          ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                          : "https://placehold.co/500x750/141A29/ffffff?text=No+Poster"
                      }
                      alt={movie.title || "Movie"}
                      className="w-full aspect-[2/3] object-cover group-hover:scale-105 transition duration-500"
                    />

                    {/* Rating */}
                    <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-md px-3 py-1 rounded-full text-yellow-400 text-sm font-bold">
                      ★ {movie.vote_average?.toFixed(1) || "N/A"}
                    </div>

                    {/* Bookmark Icon */}
                    <div className="absolute top-3 right-3 bg-purple-600 w-9 h-9 rounded-full flex items-center justify-center text-white shadow-lg">
                      ♥
                    </div>

                  </div>

                  {/* Card Details */}
                  <div className="p-3 sm:p-4">

                    <h2 className="text-white font-bold text-base sm:text-lg truncate">
                      {movie.title || "Untitled Movie"}
                    </h2>

                    <p className="text-gray-400 text-sm mt-2">
                      {movie.release_date || "Release date N/A"}
                    </p>

                    <button
                      onClick={() =>
                        navigate(`/movie/${movie.id || item.movieId}`)
                      }
                      className="w-full mt-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white text-sm font-semibold transition-all duration-300"
                    >
                      View Details →
                    </button>

                  </div>
                </div>
              );
            })}

          </div>
        </>
      )}

    </div>
  );
}
