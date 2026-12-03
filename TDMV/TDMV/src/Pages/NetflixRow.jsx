import React from "react";
import { useState,useEffect,USE } from "react";
import axios from "axios"
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export default function NetflixRow({ heading, data =[] }) {
      // const [data, setData] = useState([]);
    const {id} = useParams();
    
 
  // useEffect(() => {

  //   axios.get("http://localhost:3000/popular")
  //     .then((res) => setData(res.data))
  //     .catch((err) => console.log(err));

  // }, []);

  return (
    <div className="bg-[#141414]">

      {/* Heading */}
      <h2 className="text-white text-3xl font-bold mb-4">
        {heading}
      </h2>
      {/* Movie Row */}
      <div className="flex gap-4 overflow-x-auto scrollbar-hide">
   {data.map((item) => (
          <div
            key={item.id}
          
            className="relative flex-shrink-0 w-[290px] h-[165px] rounded-lg overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 hover:z-20"
          >
            <img
              src={`https://image.tmdb.org/t/p/w780${item.backdrop_path}`}
              alt={item.title}
              className="w-full h-full object-cover"
            />

            {/* Dark Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>

            {/* TOP 10 Badge */}
            <div className="absolute top-2 right-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
              TOP 10
            </div>

            {/* Movie Title */}
            <h3 className="absolute bottom-10 left-3 text-white font-bold text-lg">
              {item.title}
            </h3>

            {/* Bottom Badges */}
            <div className="absolute bottom-0 left-0 flex">
              <span className="bg-red-600 text-white px-3 py-1 text-xs font-semibold">
                New Episode
              </span>

              <span className="bg-white text-black px-3 py-1 text-xs font-semibold">
                Watch Now
              </span>
            </div>
          </div>
         ))}

      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }

        .scrollbar-hide {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
      `}</style>

    </div>
  );
}