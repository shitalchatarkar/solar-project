const express = require("express")
const mongoose = require("mongoose")

const cors = require("cors")
const cookieParser = require("cookie-parser")

const app = express()
require("dotenv").config()

// Middleware
app.use(express.json())
app.use(express.static("dist"))
app.use(cookieParser())
app.use(cors({ origin: "http://localhost:5173", credentials: true }))

// Routes
app.use("/api/auth", require("./router/authRoutes"))
app.use("/api/admin", require("./router/adminRoutes"))
app.use("/api/contact", require("./router/contactRoutes"))

// Error Handler (must be last middleware)


mongoose.connect(process.env.MONGO_URL)
mongoose.connection.once("open", () => {
    console.log("db connection success");

    app.listen(process.env.PORT, console.log("server success"))
})