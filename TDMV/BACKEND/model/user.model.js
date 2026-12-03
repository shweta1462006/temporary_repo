const mongoose = require("mongoose");

const MoviesUsers_Schema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    }
});

const Movies_Users = mongoose.model(
    "Movies-Users-Data",
    MoviesUsers_Schema
);

module.exports = Movies_Users;