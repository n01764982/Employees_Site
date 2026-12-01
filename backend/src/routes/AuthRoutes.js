import express from "express";

import { register, login, logout, me } from "../controllers/AuthController.js";
import { authenticate } from "../middleware/authenticate.js";
import { loginLimiter } from "../middleware/loginLimiter.js";

const router = express.Router();

router.post("/auth/register", register);
router.post("/auth/login", loginLimiter, login);
router.post("/auth/logout", logout);
router.get("/auth/me", authenticate, me);

export default router;
