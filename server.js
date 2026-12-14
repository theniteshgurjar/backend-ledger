require("dotenv").config()
const app = require("./src/app")
const connectDB = require("./src/config/db")

// server ko start krege

connectDB();

app.listen(3000, ()=>{
    console.log("server is running at port 3000")
})