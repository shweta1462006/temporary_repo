import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { Heart, Play, Star } from "lucide-react";

export default function WishlistCard() {

  const [data, setData] = useState([]);
const {id} = useParams();
  const api = axios.create({
    baseURL: "http://localhost:3000",
  });

  useEffect(() => {

    api.get(`/movie/${id}`)
      .then((res) => setData(res.data))
      .catch((err) => console.log(err));

  }, [id]);

  if (!data) {
    return (
      <div className="text-center text-light py-5">
        Loading...
      </div>
    );
  }

  return (
    <div className="container py-4">

      <div
        className="card bg-dark text-light border-0 shadow-lg overflow-hidden movie-card"
        style={{
          borderRadius: "25px",
          maxWidth: "900px",
          margin: "auto",
        }}
      >

        <div className="row g-0">

          {/* Poster */}
          <div className="col-md-4 position-relative">

            <img
              src={`https://image.tmdb.org/t/p/w500${data.poster_path}`}
              alt={data.title}
              className="img-fluid h-100"
              style={{
                objectFit: "cover",
                width: "100%",
              }}
            />

            {/* Wishlist */}
            <button
              className="btn btn-danger rounded-circle position-absolute top-0 end-0 m-3 d-flex align-items-center justify-content-center"
              style={{
                width: "50px",
                height: "50px",
              }}
            >
              <Heart size={20} fill="white" />
            </button>
          </div>

          {/* Content */}
          <div className="col-md-8">

            <div className="card-body p-4 d-flex flex-column h-100">

              {/* Title */}
              <div className="d-flex justify-content-between align-items-start">

                <div>
                  <h2 className="fw-bold mb-2">
                    {data.title}
                  </h2>

                  <p className="text-secondary">
                    {data.release_date}
                  </p>
                </div>

                {/* Rating */}
                <div
                  className="badge bg-warning text-dark px-3 py-2 fs-6 d-flex align-items-center gap-1"
                  style={{
                    borderRadius: "12px",
                  }}
                >
                  <Star size={16} fill="black" />
                  {data.vote_average}
                </div>
              </div>

              {/* Overview */}
              <p
                className="text-light mt-3"
                style={{
                  lineHeight: "1.8",
                  color: "#cfcfcf",
                }}
              >
                {data.overview}
              </p>

              {/* Buttons */}
              <div className="mt-auto d-flex gap-3 pt-4">

                <button className="btn btn-danger px-4 py-2 d-flex align-items-center gap-2 rounded-3">
                  <Play size={18} fill="white" />
                  Watch Now
                </button>

                <button className="btn btn-outline-light px-4 py-2 rounded-3">
                  More Details
                </button>

              </div>
            </div>
          </div>

        </div>
      </div>

      <style>{`
        .movie-card {
          transition: 0.4s;
          background: linear-gradient(
            135deg,
            #111,
            #1b1b1b
          );
        }

        .movie-card:hover {
          transform: translateY(-8px);
          box-shadow: 0px 20px 40px rgba(255,0,0,0.2);
        }

        .card img {
          transition: 0.4s;
        }

        .card img:hover {
          transform: scale(1.03);
        }

        button {
          transition: 0.3s;
        }

        button:hover {
          transform: scale(1.05);
        }
      `}</style>
    </div>
  );
}