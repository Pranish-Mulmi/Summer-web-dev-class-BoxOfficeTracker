import { Router } from "express";
import * as AuthController from "../controllers/authController.js";
import { protect } from "../middleware/auth.js";

const router = Router();

router.post("/register", AuthController.registerUser);
router.post("/login", AuthController.loginUser);
router.get("/me", protect, AuthController.getMe);

export default router;
