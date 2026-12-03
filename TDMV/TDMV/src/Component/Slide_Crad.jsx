import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Slide_Crad({ data = [], heading }) {
  const navigate = useNavigate();

  const [scrollIndex, setScrollIndex] = useState(0);
  const scrollRef = useRef(null);

  const handleOpen = (id) => {
    navigate(`/movie/${id}`);
  };

  const handleScroll = () => {
    const container = scrollRef.current;

    if (!container) return;

    const maxScroll =
      container.scrollWidth - container.clientWidth;

    if (maxScroll <= 0) {
      setScrollIndex(0);
      return;
    }

    const progress = container.scrollLeft / maxScroll;
    setScrollIndex(progress);
  };

  return (
    <div className="bg-[#141414]">

      {/* Heading */}
      <h3 className="text-white text-3xl font-bold mb-3">
        {heading}
      </h3>

      {/* Movie Row */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex gap-4 overflow-x-auto scrollbar-hide pb-2"
      >
        {data.map((item) => (
          <div
            key={item.id}
            onClick={() => handleOpen(item.id)}
            className="movie-card flex-shrink-0 cursor-pointer"
          >
            <img
              src={`https://image.tmdb.org/t/p/w300${item.poster_path}`}
              alt={item.title}
              className="w-[180px] rounded-lg transition-all duration-300"
            />

            <p className="text-center text-white text-sm mt-2">
              {item.title}
            </p>
          </div>
        ))}
      </div>

      {/* Netflix Style Progress Indicator */}
      <div className="flex justify-end mt-2">

        <div className="flex gap-[3px]">

          {[0, 1, 2, 3, 4].map((_, index) => (
            <div
              key={index}
              className={`h-[3px] w-8 rounded-full transition-all duration-300 ${
                scrollIndex >= index / 4
                  ? "bg-white"
                  : "bg-gray-600"
              }`}
            />
          ))}

        </div>

      </div>

      <style>{`
        .movie-card{
          transition:0.3s;
        }

        .movie-card:hover{
          transform:scale(1.08);
          z-index:20;
        }

        .movie-card img:hover{
          box-shadow:0 12px 35px rgba(0,0,0,.6);
        }

        .scrollbar-hide::-webkit-scrollbar{
          display:none;
        }

        .scrollbar-hide{
          -ms-overflow-style:none;
          scrollbar-width:none;
        }
      `}</style>

    </div>
  );
}