require("dotenv").config();
const app = require("./index.js");
 const connectDB = require("./db/user.db.js")

const port = 3000;


const startServer = async()=>{
    await connectDB()
    app.listen(port,"0.0.0.0",()=>{
    console.log(`http://localhost:${port}`)
})

}

startServer()

