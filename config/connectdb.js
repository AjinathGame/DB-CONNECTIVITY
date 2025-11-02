import mongoose from "mongoose";

const connectDB = async ()=>{
    try {
        let connectivity = await mongoose.connect(process.env.DB_URL);

        if(connectivity){
            console.log("Database connected successfully");
        }else{

            console.log("Database connection failed");
        }
    } catch (error) {
        console.log("Error connecting to database:", error);
    }
}

export default connectDB;