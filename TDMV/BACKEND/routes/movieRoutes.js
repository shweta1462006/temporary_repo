const express = require('express')
const movieRouter = express.Router()
const {bookmarkdata,deleteBookmarked, bookmarked, Movies,HomePage,ShowsFilter, PopularMovies,TvShow, DetailPage,popularPage1, MovieTrailer,ActionMovies,KDramas } = require("../controller/movieController.js");
// const {HomePage,} =require("../controller/movieController.js")

movieRouter.get("/home",HomePage);
movieRouter.get("/popular",PopularMovies);
movieRouter.post("/bookmarked/:id",bookmarked);
movieRouter.get("/bookmark",bookmarkdata);

movieRouter.post("/bookmarked/:id",deleteBookmarked);

movieRouter.get("/tvshow",TvShow);
movieRouter.get("/movie/:id",DetailPage);
movieRouter.get("/discover",popularPage1)
movieRouter.get("/action", ActionMovies);
movieRouter.get("/kdrama", KDramas);
movieRouter.get("/movies", Movies);
movieRouter.get("/shows", ShowsFilter);
movieRouter.get("/moviesshow/:id",MovieTrailer)


module.exports = movieRouter;