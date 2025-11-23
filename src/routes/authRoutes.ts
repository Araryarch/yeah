// TODO: Tulis semua routes endpoint API disini

import { Router } from "express";
import { getProfile, login, register } from "../controllers/authController";
import { authMiddleware } from "../middleware/authMiddleware";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", authMiddleware, getProfile);

export default router;
