const {allMovies,getActionMovies,getShows, getPopularMovies,getTrendingTVShows, getMovieDetails,discoverMovies,getMovieVideos,  
  // getMegaStars,
  // getThrillers,
  // getUSTvShows,
  getKDramas,
  // getGemsForYou
} = require("../services/movieServices.js")
const Bookmark = require("../model/bookmarked.model.js");
const crypto = require("crypto")
async function HomePage(req,res) {
    res.send("node js in home page")
    
};

async function KDramas(req, res) {
  const data = await getKDramas();
  res.send(data.results);
}

async function ShowsFilter(req, res) {
  try {
    const { region, genre, sort } = req.query;

    const data = await getShows({
      region,
      genre,
      sort,
    });

    res.send(data.results);
  } catch (err) {
    console.log(err);
    res.status(500).send("Error");
  }
}



async function Movies(req,res) {
  
  try {
    const { region, genre, sort } = req.query;

    const data = await allMovies({
      region,
      genre,
      sort,
    });

    res.send(data.results);
  } catch (err) {
    console.log(err);
    res.status(500).send("Error");
  }

}



async function ActionMovies(req, res) {
  try {
    const data = await getActionMovies();
    res.send(data.results);
  } catch (err) {
    console.log(err);
    res.status(500).send("Error");
  }
}
async function PopularMovies(req,res) {
    const data = await getPopularMovies();
    console.log(data.results)
    res.send(data.results)
    }
async function TvShow(req,res) {
    const data = await getTrendingTVShows();
    res.send(data.results)
}

async function MovieTrailer(req, res) {
  try {
    const { id } = req.params;

    const data = await getMovieVideos(id);

    res.send(data);
  } catch (err) {
    console.log(err);
    res.status(500).send({ message: "Trailer not found" });
  }
}
async function DetailPage(req,res){
        try {
    const { id } = req.params;
     const movieId = String(id).replace(/^:/, "");
    const getMovie  = await getMovieDetails(movieId);
    console.log("getmovieeeeees",getMovie)
    res.send(
       getMovie
    )


  } catch (error) {
    res.status(500).json({
      message: "Movie Details Fetch Failed"
    });
  }
    }

async function bookmarkdata(req, res) {
  try {
    const { username } = req.query;

    // Check username
    if (!username) {
      return res.status(400).json({
        message: "Username is required"
      });
    }

    // Get user's bookmarked movies
    const bookmarks = await Bookmark.find({
      username: username
    }).sort({ createdAt: -1 });

    if (bookmarks.length === 0) {
      return res.status(200).json({
        message: "No Bookmarked Movies Found",
        total: 0,
        data: []
      });
    }

    return res.status(200).json({
      message: "Bookmarked Movies Fetched Successfully",
      total: bookmarks.length,
      data: bookmarks
    });

  } catch (error) {
    console.log("Bookmark Fetch Error:", error);

    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message
    });
  }
}
   

async function bookmarked(req, res) {
    try {

        const { id } = req.params;
        const { username, movie } = req.body;

        // Validation
        if (!username || !movie) {
            return res.status(400).json({
                message: "Username and Movie Required"
            });
        }

        // Check Already Bookmarked
        const existingMovie = await Bookmark.findOne({
            username: username,
            movieId: id
        });

        if (existingMovie) {
            return res.status(409).json({
                message: "Movie Already Bookmarked"
            });
        }

        // Save Bookmark
        
        
        const newBookmark = await Bookmark.create({

            username: username,
            movieId: id,
            movie: movie

        });

        return res.status(201).json({
            message: "Movie Bookmarked Successfully",
            data: newBookmark
        });

    } catch (error) {

        console.log("Bookmark Error:", error);

        return res.status(500).json({
            message: "Internal Server Error",
            error: error.message
        });

    }
}
async function deleteBookmarked(req, res) {
  try {
    const { id } = req.params;
    const { username } = req.body;

    if (!username) {
      return res.status(400).json({
        message: "Username is required"
      });
    }

    const deletedMovie = await Bookmark.findOneAndDelete({
      username: username,
      movieId: id
    });

    if (!deletedMovie) {
      return res.status(404).json({
        message: "Bookmarked Movie Not Found"
      });
    }

    return res.status(200).json({
      message: "Movie Removed from Wishlist Successfully",
      data: deletedMovie
    });

  } catch (error) {
    console.log("Delete Bookmark Error:", error);

    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message
    });
  }
}

 async function popularPage1(req, res) {
  const { sort, genre, fromDate, toDate, language } = req.query;

  const params = {};

  if (sort) params.sort_by = sort;
  
  if (genre) params.with_genres = genre;
  if (language) params.with_original_language = language;
  if (fromDate) params["primary_release_date.gte"] = fromDate;
  if (toDate) params["primary_release_date.lte"] = toDate;

  const data = await discoverMovies(params);

  res.send({movies:data});
}
    


module.exports={bookmarkdata,deleteBookmarked,bookmarked,Movies,ActionMovies,ShowsFilter, HomePage,PopularMovies,TvShow,DetailPage,popularPage1,MovieTrailer,KDramas}