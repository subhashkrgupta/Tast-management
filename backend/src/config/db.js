import mongoose from 'mongoose';

export const connectDB = async ()=>{
    try {
        if(!process.env.MONGO_URL){
            console.log("mongodb is not set in .env file");
            process.exit(1);
        }
        const conn= await mongoose.connect(process.env.MONGO_URL);
        console.log(`mongodb connected:${conn.connection.host}`);
    } catch (error) {
        console.log("mongodb connection failed",error.message);
        process.exit(1);
    }
}