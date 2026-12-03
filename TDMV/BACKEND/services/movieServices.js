const axios = require("axios");

const BASE_URL = process.env.BASE_URL;
const API_KEY = process.env.TMDB_API_KEY;

async function searchMovies(query) {
  try {
    const res = await axios.get(BASE_URL + "/search/movie", {
      params: {
        query,
        api_key: API_KEY,
      },
    });

    console.log(res.data);
    return res.data;
  } catch (error) {
    console.error(error);
  }
}


async function getActionMovies() {
  try {
    const res = await axios.get(BASE_URL + "/discover/movie", {
      params: {
        api_key: API_KEY,
        with_genres: 28,
      },
    });

    return res.data;
  } catch (error) {
    console.error(error);
  }
}
async function getMovieDetails(id) {
  try {
    const res = await axios.get(BASE_URL + "/movie/" + id, {
      params: {
        api_key: API_KEY,
      },
    });

    console.log(res.data);
    return res.data;
  } catch (error) {
    console.error(error);
  }
}

async function getMovieVideos(id) {
  try {
    const res = await axios.get(BASE_URL + "/movie/" + id + "/videos", {
      params: {
        api_key: API_KEY,
      },
    });

    return res.data;
  } catch (error) {
    console.error(error);
  }
}

async function getPopularMovies() {
  try {
    const res = await axios.get(BASE_URL + "/movie/popular", {
      params: {
        api_key: API_KEY,
      },
    });

    console.log(res.data);
    return res.data;
  } catch (error) {
    console.error(error);
  }
}

async function getTrendingTVShows() {
  try {
    const res = await axios.get(BASE_URL + "/trending/tv/day", {
      params: {
        api_key: API_KEY,
      },
    });

    console.log(res.data);
    return res.data;
  } catch (error) {
    console.error(error);
  }
}
async function getShows({ region, genre, sort }) {
  const params = {
    api_key: API_KEY,
  };

  if (region) {
    params.with_origin_country = region;
  }

  if (genre) {
    params.with_genres = genre;
  }

  if (sort) {
    params.sort_by = sort;
  }

  const res = await axios.get(BASE_URL + "/discover/tv", {
    params,
  });

  return res.data;
}

async function discoverMovies(params) {
  try {
    const res = await axios.get(BASE_URL + "/search/movie", {
      params: {
        api_key: API_KEY,
        ...params,
      },
    });

    console.log(res.data);
    return res.data;
  } catch (error) {
    console.error(error);
  }
}
// Mega Action
 async function getMegaActionMovies() {
  const response = await axios.get(`${BASE_URL}/discover/movie`, {
    params: {
      api_key: API_KEY,
      with_genres: 28,
      sort_by: "popularity.desc",
    },
  });

  return response.data;
}

// Mega Stars
 async function getMegaStars() {
  const response = await axios.get(`${BASE_URL}/person/popular`, {
    params: {
      api_key: API_KEY,
    },
  });

  return response.data;
}

// Chilling Thriller
 async function getThrillers() {
  const response = await axios.get(`${BASE_URL}/discover/movie`, {
    params: {
      api_key: API_KEY,
      with_genres: 53,
      sort_by: "popularity.desc",
    },
  });

  return response.data;
}

async function allMovies({ region, genre, sort }) {
  const params = {
    api_key: API_KEY,
  };

  // Region filter
  if (region) {
    params.with_origin_country = region;
  }

  // Genre filter
  if (genre) {
    params.with_genres = genre;
  }

  // Sorting
  if (sort) {
    params.sort_by = sort;
  }

  const res = await axios.get(
    BASE_URL + "/discover/movie",
    {
      params,
    }
  );

  return res.data;
}

// US TV Shows
 async function getUSTvShows() {
  const response = await axios.get(`${BASE_URL}/discover/tv`, {
    params: {
      api_key: API_KEY,
      with_origin_country: "US",
      sort_by: "popularity.desc",
    },
  });

  return response.data;
}

// K-Dramas
 async function getKDramas() {
  const response = await axios.get(`${BASE_URL}/discover/tv`, {
    params: {
      api_key: API_KEY,
      with_origin_country: "KR",
      sort_by: "popularity.desc",
    },
  });

  return response.data;
}



// Gems For You
 async function getGemsForYou() {
  const response = await axios.get(`${BASE_URL}/discover/movie`, {
    params: {
      api_key: API_KEY,
      sort_by: "vote_average.desc",
      "vote_count.gte": 500,
    },
  });

  return response.data;
}

module.exports = {
  searchMovies,
  getMovieDetails,
  getPopularMovies,
  discoverMovies,
  getTrendingTVShows,
  getMovieVideos,
  getActionMovies,
  getMegaStars,
  getThrillers,
  getUSTvShows,
  getKDramas,
  getGemsForYou,
  getShows,
  allMovies
};