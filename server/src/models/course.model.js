import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({

    courseName: {
        type:String,
        required: true,

    }, 

    description:{

        type:String,
        required: true
    },

    price:{
        type:Number,
        required: true
    },

    imageUrl:{

        type:String,
        required: true
    },

    videos: [
        {
            title:String,
            videoUrl : String,
            duration:Number
        }
    ],
    

    createdBy: {
        type: mongoose.Types.ObjectId,
        ref: "User"
    }
})

const Course = mongoose.model("course", courseSchema);
export default Course;