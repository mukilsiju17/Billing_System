import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();
import "./Connections/DbConnection.js";
import router from "./Routes/Route.js";
import cookieParser from "cookie-parser";

const app = express();
app.use(cors());
app.use(cookieParser());
app.use(express.json())
app.use("/api", router);    

app.listen(process.env.PORT || 5000, () => {
    console.log("Server started on port 5000");
})