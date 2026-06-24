import courseModel from "../models/course.model.js"
import { uploadImage } from "../services/storage.service.js";



async function addCourse(req, res) {

    try {

        const { courseName, description, price, imageUrl } = req.body;
        const course = await courseModel.findOne({ courseName });


        if (course) {
            return res.status(409).json({ message: "Course already exists" });
        }


        if (!req.file && !imageUrl) {
            return res.status(400).json({ message: "Image file or imageUrl is required" });
        }

        let uploadedUrl = imageUrl;
        if (req.file) {
            const result = await uploadImage(req.file.buffer, req.file.originalname);
            uploadedUrl = result.url;
        }




        const newCourse = await courseModel.create({

            courseName,
            description,
            price,
            imageUrl: uploadedUrl,
            createdBy: req.userId
        });

        return res.status(201).json({
            newCourse,
            message: "course added successfully "
        });


    } catch (error) {

        return res.status(500).json({
            message: error.message

        })
    }

}


async function getAllCourses(req, res) {

    try {

        const courses = await courseModel.find()


        return res.status(200).json({

            courses,
            message: "course fetched successfully "
        });
    }

    catch (error) {

        return res.status(500).json({
            message: error.message

        });
    }


}



async function getCourse(req, res) {

    try {

        const course = await courseModel.find({
            createdBy: req.userId
        });

        if ((await course).length == 0) {

            return res.status(404).json({
                message: "course does not exist of this user"
            });
        }

        return res.status(200).json({

            course,
            message: "course found successfully "
        });

    }

    catch (error) {

        return res.status(500).json({

            message: error.message
        });
    }


}

async function deleteCourse(req, res) {

    try {

        const course = await courseModel.findByIdAndDelete(req.params.id);

        if (!course) {
            return res.status(404).json({
                message: "course does not exists "
            });
        }

        return res.status(200).json({
            message: "course deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
}

async function updateCourse(req, res) {

    try {

        const { courseName, description, price, imageUrl } = req.body;

        let updatedCourse = {
            courseName,
            description,
            price,
            imageUrl
        }

        let updatedUrl = imageUrl;

        if (req.file) {

            const result = await uploadImage(req.file.buffer, req.file.originalname);
            updatedUrl = result.url
        }

        updateCourse.imageUrl = updatedUrl
        const course = await courseModel.findByIdAndUpdate(req.params.id,
            updateCourse,
            {
                new: true
            }
        );

        if (!updatedCourse) {
            return res.status(404).json({
                message: "Course not found."
            });
        }

        return res.status(200).json({
            updatedCourse,
            message: "Course updated successfully."
        });


    }

    catch (error) {

        return res.status(500).json({
            message: error.message
        });
    }







}

export default { addCourse, getAllCourses, getCourse, deleteCourse, updateCourse };