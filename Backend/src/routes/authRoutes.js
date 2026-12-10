import express from "express";

import AuthController from "../controllers/auth.controller.js";
import protect from "../middleware/auth.middleware.js";

const router = express.Router();

//Authentication Routes
router.post('/register', AuthController.register)
router.post('/login', AuthController.login)
router.post('/logout', AuthController.logout);
router.get('/me', protect, AuthController.getMe)

export default router;