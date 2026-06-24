import mongoose from "mongoose";


async function connectDB(){

    try{

        await mongoose.connect(process.env.MONGO_URI);
        console.log("Database connected successfully ");
    }catch(err){

        console.log(err);
    }
}

export default connectDB;