const express = require("express");
const router = express.Router();

const {
  bookTicket
} = require("../controller/booking.controller.js");

router.post("/book", bookTicket);

module.exports = router;