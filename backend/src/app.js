import express from 'express';
import cookieParser from 'cookie-parser'
import userRoute from './routes/auth.routes.js'
import cors from 'cors'

const app = express();

app.use(cors({
    origin:process.env.CLIENT_URL || 'http://localhost:5173',
    credentials:true
}))

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({extended:true}));


app.get('/',(req,res)=>{
    res.send("welcome to the backend app");
})

app.use('/api/auth',userRoute)



export default app ;