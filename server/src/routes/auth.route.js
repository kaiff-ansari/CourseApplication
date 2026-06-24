import express from "express";
import authController from "../controllers/auth.controller.js";

const router = express.Router();



router.post('/signup', authController.register);
router.post('/signup/admin', authController.registerAdmin);
router.post('/login', authController.login);

export default router;
