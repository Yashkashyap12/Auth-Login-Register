import express from "express";
const router = express.Router();
import { verifyToken } from "../middlewares/authMiddleware.js";
import { register, login, profile } from "../controllers/authController.js";

router.post("/register", register);
router.post("/login", login);
router.get('/profile',verifyToken, profile);
export default router;
