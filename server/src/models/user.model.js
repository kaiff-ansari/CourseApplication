import mongoose from "mongoose";


const userSchema = new mongoose.Schema({

    email: {type:String, required:true},
    name: {type:String, required:true},
    password: {type:String, required:true},
    role: {
        type: String,
         enum: ["user", "admin"],
         default: "user"
        }


})


const User = mongoose.model("user", userSchema);

export default User;