const {allMovies,getActionMovies,getShows, getPopularMovies,getTrendingTVShows, getMovieDetails,discoverMovies,getMovieVideos,  
  // getMegaStars,
  // getThrillers,
  // getUSTvShows,
  getKDramas,
  // getGemsForYou
} = require("../services/movieServices.js")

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
    const id = req.params.id;
    const getMovie  = await getMovieDetails(id);
    res.send(
       getMovie
    )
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
    


module.exports={Movies,ActionMovies,ShowsFilter, HomePage,PopularMovies,TvShow,DetailPage,popularPage1,MovieTrailer,KDramas}