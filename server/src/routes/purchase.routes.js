import express from "express";
import {purchaseCourse} from "../controllers/purchase.controller.js";
import auth from "../middlewares/auth.middleware.js";



const router = express.Router();

router.post("/course/purchase/:id", auth, purchaseCourse );

export default router;