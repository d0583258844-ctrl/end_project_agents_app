import express from "express"
import dotenv from "dotenv"
import connectToMongoDB from "./db/connectToMongoDB.js"
import authRoutes from "./routes/authroute.js"
import reportsRoutes from "./routes/reportsroute.js"
import adminRoutes from "./routes/adminroute.js"
import cookieParser from "cookie-parser"
import cors from "cors"

dotenv.config()

const port = process.env.PORT || 5000
const app = express()

app.use(express.json())

app.use(cors())

app.use(cookieParser())

app.use("/admin", adminRoutes)

app.use("/auth", authRoutes)

app.use("/reports", reportsRoutes)

// app.get("/", (req, res) => {
//     try {
//         res.status(201).json({ message: "hello world" })
//     } catch (error) {
//         res.status(401).json({ message: "Error loading message" })
//     }
// })

// app.use("/auth", authRoutes)
// app.use("/admin", adminRoutes)
// app.use("/reports", reportsRoutes)

app.listen(port, () => {
    connectToMongoDB()
    console.log(`App is runing on port: ${port}`);
})