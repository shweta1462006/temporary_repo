
const mongoose = require("mongoose");

 const connectDB = async () => {
    try {
        await mongoose.connect(process.env.url);

        console.log("MongoDB Connected Successfully");

    } catch (error) {
        console.log("MongoDB Connection Error:", error.message);
        throw error;
    }
};
module.exports = connectDB;
