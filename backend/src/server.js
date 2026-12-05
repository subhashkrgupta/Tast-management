import dotenv from 'dotenv';
import app from './app';


dotenv.config();

const PORT = process.env.PORT || 5000 ;


const startServer = async ()=>{
    try {
        //connect to the database

        app.listen(PORT,()=>{
            `server is running on the ${PORT}`
        })
    } catch (error) {
        console.log("failed to connect to the server",error.message)
        process.exit(1);
    }
}

startServer()