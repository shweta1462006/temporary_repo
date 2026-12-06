const mongoose = require("mongoose");

const bookmarkSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true
  },

  movieId: {
    type: String,
    required: true
  },

  movie: {
    type: mongoose.Schema.Types.Mixed,
    required: true
  }

}, { timestamps: true });

bookmarkSchema.index(
  { username: 1, movieId: 1 },
  { unique: true }
);

module.exports = mongoose.model("Bookmark", bookmarkSchema);