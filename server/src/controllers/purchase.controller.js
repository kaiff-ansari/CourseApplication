import courseModel from "../models/course.model.js";
import purchaseModel from "../models/purchase.model.js"


export async function purchaseCourse(req, res) {

    try {

        const course = await courseModel.findById(req.params.id);

        if (!course) {

            return res.status(404).json({

                message: "course does not exists "
            });
        }

        const purchase = await purchaseModel.create({
            userId: req.userId,
            courseId: course._id
        });

        return res.status(201).json({
            message: "course purchased successfully",
            purchase
        });

    } catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }


}

