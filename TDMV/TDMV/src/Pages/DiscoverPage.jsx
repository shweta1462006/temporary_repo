import React, { useEffect, useState } from "react";
import axios from "axios";

export default function MoviesPage() {

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [sort, setSort] = useState("popularity.desc");
  const [genre, setGenre] = useState("");
  const [language, setLanguage] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const api = axios.create({
    baseURL: "http://localhost:3000/",
  });

  const fetchMovies = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await api.get("/discover", {
        params: {
          sort,
          genre,
          language,
          fromDate,
          toDate,
        },
      });

      // SAFE RESPONSE HANDLING
      const data = res.data?.movies || res.data || [];
      setMovies(Array.isArray(data) ? data : []);

      console.log("Movies Data:", data);

    } catch (err) {
      console.log(err);
      setError("Failed to load movies");
      setMovies([]);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchMovies();
  }, [sort, genre, language, fromDate, toDate]);

  return (
    <div className="container-fluid bg-dark text-white min-vh-100 py-4">

      <div className="row">

        {/* SIDEBAR */}
        <div className="col-md-3">

          <h4>Filters</h4>

          <select
            className="form-select mb-3"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="popularity.desc">Popularity</option>
            <option value="vote_average.desc">Top Rated</option>
            <option value="release_date.desc">Latest</option>
          </select>

          <div className="d-flex flex-wrap gap-2 mb-3">
            {[
              { id: "28", name: "Action" },
              { id: "35", name: "Comedy" },
              { id: "18", name: "Drama" },
              { id: "27", name: "Horror" },
            ].map((g) => (
              <button
                key={g.id}
                className={`btn btn-sm ${
                  genre === g.id ? "btn-danger" : "btn-outline-light"
                }`}
                onClick={() => setGenre(g.id)}
              >
                {g.name}
              </button>
            ))}
          </div>

          <input
            type="date"
            className="form-control mb-2"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
          />

          <input
            type="date"
            className="form-control mb-3"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
          />

          <select
            className="form-select"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option value="">All Languages</option>
            <option value="en">English</option>
            <option value="hi">Hindi</option>
          </select>

        </div>

        {/* MOVIES */}
        <div className="col-md-9">

          {loading && (
            <div className="text-center py-5">
              <h5>Loading movies...</h5>
            </div>
          )}

          {error && (
            <div className="alert alert-danger">
              {error}
            </div>
          )}

          {!loading && movies.length === 0 && (
            <div className="text-center py-5">
              <h5>No Movies Found</h5>
            </div>
          )}

          <div className="row g-3">

            {movies.map((movie) => (

              <div key={movie.id} className="col-lg-3 col-md-4 col-sm-6">

                <div className="card bg-black text-white border-0 shadow">

                  <img
                    src={
                      movie.poster_path
                        ? `https://image.tmdb.org/t/p/w342${movie.poster_path}`
                        : "https://via.placeholder.com/300x450?text=No+Image"
                    }
                    className="card-img-top"
                    alt={movie.title}
                  />

                  <div className="card-body">

                    <div className="badge bg-danger mb-2">
                      {movie.vote_count || 0}
                    </div>

                    <h6>{movie.title || "No Title"}</h6>

                    <small className="text-muted">
                      {movie.release_date
                        ? new Date(movie.release_date).toLocaleDateString()
                        : "N/A"}
                    </small>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>
  );
}