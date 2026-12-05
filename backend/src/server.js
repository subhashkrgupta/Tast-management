import dotenv from 'dotenv';
import app from './app.js';
import { connectDB } from './config/db.js';


dotenv.config();

const PORT = process.env.PORT || 5000 ;


const startServer = async ()=>{
    try {
        //connect to the database
        await connectDB()

        app.listen(PORT,()=>{
          console.log(`server is running or ${PORT}`)
        })
    } catch (error) {
        console.log("failed to connect to the server",error.message)
        process.exit(1);
    }
}

startServer()