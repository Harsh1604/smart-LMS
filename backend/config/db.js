import mongoose from "mongoose";

const connectDB = async () => {
    try{
        const connection = await mongoose.connect(process.env.MONGO_URI);
        console.log('db connected successfully');
    } catch(err){
        console.error(err);
    }
}

export default connectDB;