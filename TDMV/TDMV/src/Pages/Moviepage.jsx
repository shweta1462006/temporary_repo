import React from 'react'
import MovieData from '../Component/MovieData.jsx'

export default function Moviepage() {
  return (
  <div className="min-h-screen bg-[#08080a] text-gray-200 antialiased font-sans px-4 sm:px-6 py-6">
      <div className="max-w-7xl mx-auto">
        
<MovieData type="movies" whichShow="Moviesss" />
      </div>
    </div>
  )
}
