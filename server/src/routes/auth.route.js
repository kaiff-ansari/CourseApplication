import express from "express";
import authController from "../controllers/auth.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { signupSchema } from "../validations/auth.validation.js";

const router = express.Router();



router.post('/signup', validate(signupSchema), authController.register);
router.post('/signup/admin', authController.registerAdmin);
router.post('/login', authController.login);

export default router;
