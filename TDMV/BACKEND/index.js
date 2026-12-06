const express = require("express");
const cors  = require("cors")
const path = require("path");
// const session  = require("express-session");
const movieRouter = require("./routes/movieRoutes.js");
const userRouter = require("./routes/userRoutes.js");
const bookingRoutes = require("./routes/booking.router.js");
const app = express();
app.use(cors({   origin: "http://localhost:5173" }));

app.use(express.json());

// app.use(express.urlencoded({ extended: true }));
// app.use(session({
//     secret:"SHWETA",
//     resave:false,
//     saveUninitialized:false,
//     cookie:{
//         httpOnly:true,
//         secure:false,
//       maxAge: 1000 * 60 * 60
//     }
// }));


app.use("/",movieRouter)
app.use("/user",userRouter)
app.use("/booking", bookingRoutes);
app.use(
  "/tickets",
  express.static(path.join(__dirname, "uploads", "tickets"))
);
module.exports = app;