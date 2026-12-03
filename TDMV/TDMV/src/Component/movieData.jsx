import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { FiStar, FiFilter, FiTv, FiCalendar, FiChevronLeft, FiChevronRight } from "react-icons/fi";

export default function MovieData({type,whichShow}) {
      const [allShows, setAllShows] = useState([]); // Master 100 items from API
  const [loading, setLoading] = useState(true);
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 12;

  // Filter States
  const [region, setRegion] = useState("");
  const [genre, setGenre] = useState("");
  const [sort, setSort] = useState("popularity.desc");

  // Fetch 100 items from backend when filters change
  useEffect(() => {
    setLoading(true);
    setCurrentPage(1); // Reset to page 1 on filter change
    axios
      .get(`http://localhost:3000/${type}`, {
        params: { region, genre, sort, limit: 100 },
      })
      .then((res) => {
        setAllShows(res.data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [region, genre, sort]);

  // Calculate Paginated Slice
  const totalPages = Math.ceil(allShows.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentShows = allShows.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  // Handle Page Change with Smooth Scroll
  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div>
              {/* Header & Filter Controls Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-red-950/40">
          
          {/* Title */}
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-red-600/15 text-red-500 rounded-lg border border-red-500/20 shadow-sm shadow-red-900/30">
              <FiTv className="text-lg" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white tracking-wide">
               {whichShow}
              </h1>
              <p className="text-[11px] text-gray-400">
                Page <span className="text-red-400 font-semibold">{currentPage}</span> of {totalPages || 1} ({allShows.length} total)
              </p>
            </div>
          </div>

          {/* Compact Red & Black Filter Controls */}
          <div className="flex flex-wrap items-center gap-2 bg-[#101014] p-1.5 rounded-xl border border-red-900/30 text-xs shadow-md">
            <div className="flex items-center gap-1 px-2 text-gray-400 font-medium text-[11px]">
              <FiFilter className="text-xs text-red-500" />
              <span>Filter</span>
            </div>

            {/* Region Select */}
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="bg-[#08080a] text-gray-300 rounded-md border border-red-900/40 px-2.5 py-1 text-[11px] outline-none focus:border-red-500 transition-colors cursor-pointer"
            >
              <option value="">All Regions</option>
              <option value="IN">🇮🇳 India</option>
              <option value="US">🇺🇸 USA</option>
              <option value="GB">🇬🇧 UK</option>
              <option value="KR">🇰🇷 Korea</option>
              <option value="JP">🇯🇵 Japan</option>
            </select>

            {/* Genre Select */}
            <select
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              className="bg-[#08080a] text-gray-300 rounded-md border border-red-900/40 px-2.5 py-1 text-[11px] outline-none focus:border-red-500 transition-colors cursor-pointer"
            >
              <option value="">All Genres</option>
              <option value="10759">Action</option>
              <option value="18">Drama</option>
              <option value="35">Comedy</option>
              <option value="80">Crime</option>
              <option value="10765">Sci-Fi</option>
            </select>

            {/* Sort Select */}
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="bg-[#08080a] text-gray-300 rounded-md border border-red-900/40 px-2.5 py-1 text-[11px] outline-none focus:border-red-500 transition-colors cursor-pointer"
            >
              <option value="popularity.desc">Popularity</option>
              <option value="vote_average.desc">Top Rated</option>
              <option value="first_air_date.desc">Latest</option>
              <option value="first_air_date.asc">Oldest</option>
            </select>
          </div>

        </div>

        {/* Content Grid */}
        {loading ? (
          /* Dark Red Skeleton Loader */
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
            {[...Array(ITEMS_PER_PAGE)].map((_, i) => (
              <div
                key={i}
                className="bg-[#101014] rounded-lg h-[240px] animate-pulse border border-red-950/30"
              />
            ))}
          </div>
        ) : (
          <>
            <motion.div
              layout
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5 min-h-[500px]"
            >
              <AnimatePresence mode="wait">
                {currentShows.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    whileHover={{ y: -4, transition: { duration: 0.15 } }}
                    className="group bg-[#101014] rounded-lg overflow-hidden border border-red-950/40 hover:border-red-600/60 shadow-lg hover:shadow-red-950/30 transition-all duration-200 cursor-pointer flex flex-col justify-between"
                  >
                    {/* Compact Poster Image */}
                    <div className="relative w-full aspect-[2/2.8] overflow-hidden bg-[#050507]">
                      <img
                        src={
                          item.poster_path
                            ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
                            : "https://via.placeholder.com/500x750?text=No+Poster"
                        }
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />

                      {/* Top HD Tag */}
                      <div className="absolute top-1.5 left-1.5 bg-black/80 backdrop-blur-md px-1.5 py-0.5 rounded text-[9px] font-semibold text-red-400 border border-red-500/30 uppercase tracking-wider">
                        HD
                      </div>
                    </div>

                    {/* Bottom Metadata */}
                    <div className="p-2.5 flex flex-col justify-between flex-grow bg-[#101014]">
                      <h3 
                        title={item.name} 
                        className="font-medium text-xs text-gray-200 group-hover:text-red-400 transition-colors line-clamp-1"
                      >
                        {item.name}
                      </h3>

                      <div className="flex items-center justify-between mt-2 pt-1.5 border-t border-red-950/40 text-[10px] text-gray-400">
                        <span className="flex items-center gap-1 font-sans text-gray-400">
                          <FiCalendar className="text-red-500/70 text-[10px]" />
                          {item.first_air_date ? item.first_air_date.split("-")[0] : "N/A"}
                        </span>

                        <span className="flex items-center gap-0.5 bg-red-500/10 text-red-400 px-1.5 py-0.5 rounded border border-red-500/20 font-semibold text-[10px]">
                          <FiStar className="fill-red-400 text-[9px]" />
                          {item.vote_average ? item.vote_average.toFixed(1) : "N/A"}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-8 pt-6 border-t border-red-950/40">
                
                {/* Prev Button */}
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#101014] border border-red-900/40 text-xs text-gray-300 hover:border-red-500 hover:text-red-400 disabled:opacity-40 disabled:hover:border-red-900/40 disabled:hover:text-gray-300 transition-all cursor-pointer disabled:cursor-not-allowed"
                >
                  <FiChevronLeft className="text-sm" /> Prev
                </button>

                {/* Page Number Buttons */}
                <div className="flex items-center gap-1.5 px-2">
                  {[...Array(totalPages)].map((_, index) => {
                    const pageNum = index + 1;
                    const isActive = pageNum === currentPage;
                    return (
                      <button
                        key={pageNum}
                        onClick={() => handlePageChange(pageNum)}
                        className={`w-7 h-7 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                          isActive
                            ? "bg-red-600 text-white border-red-500 shadow-md shadow-red-950/50"
                            : "bg-[#101014] text-gray-400 border-red-900/30 hover:border-red-500/50 hover:text-gray-200"
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>

                {/* Next Button */}
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#101014] border border-red-900/40 text-xs text-gray-300 hover:border-red-500 hover:text-red-400 disabled:opacity-40 disabled:hover:border-red-900/40 disabled:hover:text-gray-300 transition-all cursor-pointer disabled:cursor-not-allowed"
                >
                  Next <FiChevronRight className="text-sm" />
                </button>

              </div>
            )}
          </>
        )}

    </div>
  )
}
