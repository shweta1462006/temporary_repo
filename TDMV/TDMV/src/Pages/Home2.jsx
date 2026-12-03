import React, { useEffect, useState } from "react";
import axios from "axios";
import Slide_Crad from "../Component/Slide_Crad";
import NetflixRow from "./NetflixRow";
import Footer from "./Footer";

export default function Home2() {
  const [data, setData] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [trailerKey, setTrailerKey] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [popular, setPopular] = useState([]);
const [action, setAction] = useState([]);
const [tvShows, setTvShows] = useState([]);
const [kdrama, kdramas] = useState([]);

  const currentMovie = data[currentIndex] || {};

  // Navbar background change on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fetch Popular Movies

useEffect(() => {
  const fetchMovies = async () => {
    try {
      const [popularRes, actionRes, tvRes,kDramaRes] = await Promise.all([
        axios.get("http://localhost:3000/popular"),
        axios.get("http://localhost:3000/action"),
        axios.get("http://localhost:3000/tvshow"),
        axios.get("http://localhost:3000/kdrama"),
      ]);

      // Hero Section
      setData(popularRes.data || []);

      // Rows
      setPopular(popularRes.data || []);
      setAction(actionRes.data || []);
      setTvShows(tvRes.data || []);
      kdramas(kDramaRes.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  fetchMovies();
}, []);

// console.log("kdramaaaaaaaaa",kdrama)
// Fetch Trailer Function
  const fetchTrailer = async (id) => {
    try {
      const res = await axios.get(`http://localhost:3000/moviesshow/${id}`);

      const trailer = res.data?.results?.find(
        (video) => video.type === "Trailer" && video.site === "YouTube"
      );

      if (trailer) {
        setTrailerKey(trailer.key);
      } else {
        setTrailerKey("");
      }
    } catch (err) {
      console.log(err);
      setTrailerKey("");
    }
  };

  // Fetch Trailer when Movie Changes
  useEffect(() => {
    if (currentMovie?.id) {
      fetchTrailer(currentMovie.id);
    }
  }, [currentMovie?.id]);

  // Auto Slider Interval (5 seconds)
  useEffect(() => {
    if (
  !data.length ||
  !popular.length ||
  !action.length ||
  !tvShows.length
) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % data.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [data.length]);

  // Loading Screen
  if (!data.length) {
    return (
      <div className="h-screen bg-black flex flex-col items-center justify-center gap-6">
        <h1 className="text-red-600 text-6xl md:text-8xl font-black tracking-widest animate-pulse drop-shadow-[0_10px_20px_rgba(225,29,72,0.5)]">
          NETFLIX
        </h1>
        <div className="w-48 h-1 bg-zinc-800 rounded-full overflow-hidden">
          <div className="h-full w-1/2 bg-red-600 rounded-full animate-pulse" />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#141414] min-h-screen text-white font-sans selection:bg-red-600 selection:text-white">
      
      {/* 🍿 Sticky Glassmorphism Navbar */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 px-6 md:px-16 py-4 flex items-center justify-between ${
          isScrolled
            ? "bg-black/85 backdrop-blur-md border-b border-white/5 shadow-2xl"
            : "bg-gradient-to-b from-black/80 via-black/40 to-transparent"
        }`}
      >
        <div className="flex items-center gap-8">
          <h1 className="text-red-600 text-3xl font-extrabold tracking-wider cursor-pointer hover:scale-105 transition-transform duration-300">
            NETFLIX
          </h1>
          <ul className="hidden md:flex items-center gap-6 text-sm text-gray-300 font-medium">
            <li className="text-white font-semibold cursor-pointer hover:text-white transition-colors">Home</li>
            <li className="cursor-pointer hover:text-gray-400 transition-colors">TV Shows</li>
            <li className="cursor-pointer hover:text-gray-400 transition-colors">Movies</li>
            <li className="cursor-pointer hover:text-gray-400 transition-colors">New & Popular</li>
            <li className="cursor-pointer hover:text-gray-400 transition-colors">My List</li>
          </ul>
        </div>

        <div className="flex items-center gap-4">
          <button className="text-gray-300 hover:text-white transition-colors">
            🔍
          </button>
          <div className="w-8 h-8 rounded-md bg-red-600 flex items-center justify-center font-bold text-sm cursor-pointer shadow-md">
            N
          </div>
        </div>
      </nav>

      <section className="relative h-screen w-full overflow-hidden bg-black">
        {/* Background Trailer / Image */}
        {trailerKey ? (
          <iframe
            className="absolute top-1/2 left-1/2 min-w-full min-h-full w-[177.77vh] h-[56.25vw] -translate-x-1/2 -translate-y-1/2 scale-125 pointer-events-none opacity-80"
            src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&mute=1&controls=0&loop=1&playlist=${trailerKey}&playsinline=1&rel=0`}
            title="Movie Trailer"
            allow="autoplay; encrypted-media"
            allowFullScreen
          />
        ) : (
          <img
            src={`https://image.tmdb.org/t/p/original${currentMovie.backdrop_path}`}
            alt={currentMovie.title}
            className="absolute inset-0 w-full h-full object-cover object-center scale-105 transition-all duration-1000 brightness-90"
          />
        )}

        {/* Ambient Gradient Overlays for Cinematic Depth */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-[#141414]/70 to-transparent z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-black/40 z-10"></div>

        {/* Hero Content */}
        <div className="relative z-20 flex h-full items-center justify-between px-6 md:px-16 lg:px-24 pt-16">
          
          {/* Left Text Column */}
          <div className="max-w-2xl">
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/20 border border-red-500/30 text-red-500 text-xs font-bold tracking-[4px] uppercase mb-4 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
              Featured Today
            </div>

            <h1 className="text-white uppercase font-black text-4xl sm:text-6xl lg:text-7xl leading-[1.1] tracking-tight drop-shadow-2xl">
              {currentMovie.title}
            </h1>

            {/* Badges & Meta */}
            <div className="flex flex-wrap items-center gap-3 mt-5 text-sm">
              <span className="text-green-400 font-bold">98% Match</span>
              <span className="border border-zinc-600 px-2 py-0.5 rounded text-xs text-gray-300 font-semibold bg-black/40">
                HD
              </span>
              <span className="text-gray-300 font-medium">
                {currentMovie.release_date?.slice(0, 4)}
              </span>
              {currentMovie.movie_time && (
                <span className="text-gray-300 font-medium">
                  {currentMovie.movie_time}
                </span>
              )}
            </div>

            <p className="mt-6 text-gray-300 text-base md:text-lg leading-relaxed max-w-xl line-clamp-3 font-normal drop-shadow">
              {currentMovie.overview}
            </p>

            {/* Action Buttons */}
            <div className="flex items-center gap-4 mt-8">
              <button className="flex items-center gap-3 px-8 py-3.5 rounded-xl bg-white text-black font-bold text-base hover:bg-white/80 active:scale-95 duration-200 shadow-2xl cursor-pointer">
                <span className="text-xl">▶</span> Play
              </button>

              <button className="flex items-center gap-3 px-7 py-3.5 rounded-xl bg-zinc-800/80 backdrop-blur-md border border-zinc-700/60 text-white font-semibold text-base hover:bg-zinc-700/80 active:scale-95 duration-200 cursor-pointer">
                <span className="text-xl">ⓘ</span> More Info
              </button>
            </div>
          </div>

          {/* Right Floating Poster (Desktop Only) */}
          <div className="hidden xl:block relative group z-20">
            {/* Ambient Glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-amber-600 rounded-3xl blur-2xl opacity-20 group-hover:opacity-40 transition duration-1000"></div>

            <div className="relative w-[280px] rounded-2xl overflow-hidden border border-white/10 shadow-[0_25px_50px_rgba(0,0,0,0.9)] group-hover:scale-105 transition-transform duration-500">
              <img
                src={`https://image.tmdb.org/t/p/w500${currentMovie.poster_path}`}
                alt={currentMovie.title}
                className="w-full object-cover"
              />
            </div>
          </div>

        </div>

        {/* Bottom Seamless Fade into Content */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#141414] to-transparent z-20"></div>
      </section>

      {/* 🎞️ Content Rows Container */}
      <div className="relative z-30 -mt-10 space-y-10 px-4 md:px-12 pb-20">
<NetflixRow
  heading="Popular Movies"
  data={popular}
/>

<NetflixRow
  heading="Action Movies"
  data={kdrama}
/>
<Slide_Crad data={tvShows} heading="Popular on Netflix" />
<Slide_Crad data={popular} heading="Continue Watching" />
<Slide_Crad data={action} heading="Action Movies" />
<Slide_Crad data={tvShows} heading="Top Rated" />      </div>

    /*  
    </div>
  );
}