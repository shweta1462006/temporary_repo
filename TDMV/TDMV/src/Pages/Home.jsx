import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Home() {
  const [data, setData] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [trailerKey, setTrailerKey] = useState("");

  const currentMovie = data[currentIndex] || {};

  // Fetch Movies
  useEffect(() => {
    axios
      .get("http://localhost:3000/popular")
      .then((res) => {
        setData(res.data || []);
      })
      .catch((err) => console.log(err));
  }, []);

  const fetchTrailer = async (id) => {
  try {
    const res = await axios.get(
      `http://localhost:3000/moviesshow/${id}`
    );

    const trailer = res.data.results.find(
      (video) =>
        video.type === "Trailer" &&
        video.site === "YouTube"
    );

    if (trailer) {
      setTrailerKey(trailer.key);
    } else {
      setTrailerKey("");
    }
  } catch (err) {
    console.log(err);
  }
};

useEffect(() => {
  if (currentMovie?.id) {
    fetchTrailer(currentMovie.id);
  }
}, [currentMovie]);

  // Auto Change Hero Movie Every 5 Seconds
  useEffect(() => {
    if (!data.length) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % data.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [data]);
console.log(trailerKey)
  // Loading Screen
  if (!data.length) {
    return (
      <div className="h-screen bg-black flex flex-col items-center justify-center gap-6">
        <h1 className="text-red-600 text-6xl font-black tracking-wider animate-pulse">
          NETFLIX
        </h1>

        <div className="w-64 h-1 bg-gray-800 rounded-full overflow-hidden">
          <div className="h-full w-1/2 bg-red-600 animate-pulse" />
        </div>

        <p className="text-gray-400 text-sm">
          Loading Movies...
        </p>
      </div>
    );
  }

  return (

  <section className="relative h-screen overflow-hidden bg-black">

    {/* Background Trailer / Image */}
    {trailerKey ? (
   <iframe
  className="absolute top-1/2 left-1/2
             w-[120vw] h-[67.5vw]
             min-w-full min-h-full
             -translate-x-1/2 -translate-y-1/2
             pointer-events-none"
  src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&mute=1&controls=0&loop=1&playlist=${trailerKey}&playsinline=1&rel=0&modestbranding=1`}
  allow="autoplay; encrypted-media"
  allowFullScreen
/>
    ) : (
      <img
        src={`https://image.tmdb.org/t/p/original${currentMovie.backdrop_path}`}
        alt={currentMovie.title}
        className="absolute inset-0 w-full h-full object-cover"
      />
    )}

    {/* Overlay */}
    <div className="absolute inset-0 bg-black/30"></div>

    <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent"></div>

    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20"></div>

    {/* Main Content */}
    <div className="relative z-10 flex h-full items-center justify-between px-10 md:px-16 lg:px-24">

      {/* Left */}
      <div className="max-w-3xl">

        <p className="text-red-500 text-lg md:text-xl font-bold tracking-[10px] uppercase mb-5">
          Tonight
        </p>

        <h1 className="text-white uppercase font-black text-5xl md:text-7xl lg:text-8xl leading-none drop-shadow-2xl">
          {currentMovie.title}
        </h1>

        <div className="flex items-center gap-5 mt-6">

      
          <span className="text-gray-300 text-lg">
            {currentMovie.release_date?.slice(0, 4)}
          </span>

          <span className="text-gray-300 text-lg">
            {currentMovie.movie_time}
          </span>
        </div>

        <p className="mt-8 text-gray-200 text-lg leading-8 max-w-2xl line-clamp-4">
          {currentMovie.overview}
        </p>

        <div className="flex gap-5 mt-10">

          <button className="px-8 py-4 rounded-full bg-red-600 text-white font-semibold hover:bg-red-700 duration-300 shadow-xl">
            ▶ Play
          </button>

          <button className="px-8 py-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 duration-300">
            ⓘ More Info
          </button>

        </div>

      </div>

      {/* Right Poster */}
    </div>

    {/* Bottom Fade */}
    <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-black to-transparent"></div>

  </section>
 );
}