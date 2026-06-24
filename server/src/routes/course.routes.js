
import express from "express";
import courseController from "../controllers/CourseController.js";

import auth from "../middlewares/auth.middleware.js";
import admin from "../middlewares/admin.middleware.js";
import upload from "../middlewares/upload.middleware.js";


const router = express.Router();

router.post("/course", auth, admin, upload.single("image"), courseController.addCourse);
router.get("/course/all", auth, admin, courseController.getAllCourses);
router.get("/course/user", auth, courseController.getCourse);
router.delete("/course/remove/:id", auth, admin, courseController.deleteCourse);
router.put("/course/update/:id", auth, admin, courseController.updateCourse);


export default router;