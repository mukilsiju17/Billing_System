import express from "express";
import auth from "../Controller/Auth.Controller.js";
const router = express.Router();

router.use("/auth", auth);
export default router;