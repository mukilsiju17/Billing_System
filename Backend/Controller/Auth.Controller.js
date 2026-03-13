import express from "express";
import { shopSchema,loginSchema} from "../Validation/Validator.js";
import {validateFilter} from "../Middleware/Authentication.js";
import { register,login } from "../Service/Auth.Service.js";
const router = express.Router();

router.post("/register",validateFilter(shopSchema,"body"), async(req, res) => {
    try {   
        const result = await register(req.body);
        return res.status(result?.statusCode || 500).json(result);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Internal server error" });
    }   
});

router.post("/login",validateFilter(loginSchema,"body"), async(req, res) => {
    try {   
        const result = await login(req.body);
        return res.status(result?.statusCode || 500).json(result);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Internal server error" });
    }   
});

export default router;  