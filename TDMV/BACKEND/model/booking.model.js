
const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  bookingId: {
    type: String,
    required: true,
    unique: true
  },

  username: {
    type: String,
    required: true
  },

  movieId: {
    type: String,
    required: true
  },

  movieTitle: {
    type: String,
    required: true
  },

  theatre: {
    type: String,
    required: true
  },

  bookingDate: {
    type: String,
    required: true
  },

  showTime: {
    type: String,
    required: true
  },

  seats: [{
    type: String
  }],

  totalAmount: {
    type: Number,
    required: true
  },

  pdfPath: {
    type: String
  },

  status: {
    type: String,
    default: "Confirmed"
  }

}, { timestamps: true });

module.exports = mongoose.model("Booking", bookingSchema);
