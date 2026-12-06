
const Booking = require("../model/booking.model.js");
const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

async function bookTicket(req, res) {
  try {
    const {
      username,
      movieId,
      movieTitle,
      theatre,
      bookingDate,
      showTime,
      seats,
      totalAmount
    } = req.body || {};

    // Validation
    if (
      !username ||
      !movieId ||
      !movieTitle ||
      !theatre ||
      !bookingDate ||
      !showTime ||
      !Array.isArray(seats) ||
      seats.length === 0 ||
      !Number.isFinite(totalAmount) ||
      totalAmount <= 0
    ) {
      return res.status(400).json({
        message: "Please provide valid booking details"
      });
    }

    // Unique booking ID
    const bookingId =
      "MH" + crypto.randomBytes(4).toString("hex").toUpperCase();

    // Create PDF folder
    const ticketFolder = path.join(
      __dirname,
      "../uploads/tickets"
    );

    fs.mkdirSync(ticketFolder, { recursive: true });

    const pdfFileName = `${bookingId}.pdf`;
    const pdfPath = path.join(ticketFolder, pdfFileName);

    // Save booking in MongoDB
    const booking = await Booking.create({
      bookingId,
      username,
      movieId,
      movieTitle,
      theatre,
      bookingDate,
      showTime,
      seats,
      totalAmount,
      pdfPath: `uploads/tickets/${pdfFileName}`
    });

    // Generate PDF
    const doc = new PDFDocument({
      size: "A4",
      margin: 50
    });

    const writeStream = fs.createWriteStream(pdfPath);

    doc.pipe(writeStream);

    doc.rect(0, 0, 595, 150).fill("#111111");

    doc.fillColor("#EF4444")
      .fontSize(28)
      .text("MOVIEHUB", 50, 45);

    doc.fillColor("#FFFFFF")
      .fontSize(13)
      .text("YOUR CINEMA TICKET", 50, 95);

    doc.moveDown(4);

    doc.fillColor("#111111")
      .fontSize(22)
      .text("Booking Confirmed!");

    doc.moveDown();

    doc.fillColor("#555555")
      .fontSize(12)
      .text(`Booking ID: ${bookingId}`);

    doc.moveDown();

    doc.fillColor("#111111")
      .fontSize(16)
      .text(movieTitle);

    doc.moveDown();

    doc.fontSize(12)
      .text(`Username: ${username}`)
      .text(`Theatre: ${theatre}`)
      .text(`Date: ${bookingDate}`)
      .text(`Show Time: ${showTime}`)
      .text(`Seats: ${seats.join(", ")}`)
      .text(`Total Amount: Rs. ${totalAmount}`);

    doc.moveDown(2);

    doc.fillColor("#EF4444")
      .fontSize(14)
      .text("Thank you for booking with MovieHub!");

    doc.end();

    // Wait until PDF is completely saved
    await new Promise((resolve, reject) => {
      writeStream.on("finish", resolve);
      writeStream.on("error", reject);
    });

    return res.status(201).json({
      message: "Ticket Booked Successfully",
      bookingId,
      data: booking,
      pdfUrl: `/tickets/${pdfFileName}`
    });

  } catch (error) {
    console.log("Booking Error:", error);

    return res.status(500).json({
      message: "Booking Failed",
      error: error.message
    });
  }
}

module.exports = { bookTicket };
