import express from "express";
import "dotenv/config";
import cors from "cors";
import cookieParser from "cookie-parser";
import { connectToDatabase } from "./config/db.js";
import authRouter from "./routes/authRoutes.js";
import projectRouter from "./routes/projectRoutes.js";

const app = express();
app.set("trust proxy", 1);

await connectToDatabase()

const origins = process.env.ORIGINS
    ? process.env.ORIGINS.split(",").map((o) => o.trim()).filter(Boolean)
    : [];

app.use(cors({origin: origins.length > 0 ? origins : true, credentials: true}))
app.use(cookieParser())
app.use(express.json({ limit: "5mb" }))

app.get("/", (req, res)=> res.send("Server is Live!"))
app.use('/api/auth', authRouter)
app.use("/api/projects", projectRouter)

// Centralized error handler 
app.use((err, _req, res, next)=>{
    if (res.headersSent) return next(err);
    const status = err.status || err.statusCode || 500;
    console.error(`[Error] ${err.message}`);
    res.status(status).json({error: err.message})
})

const port = process.env.PORT || 3000;

app.listen(port, ()=>{
    console.log(`Server is running at http://localhost:${port}`)
})