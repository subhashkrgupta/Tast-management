import express from 'express';
import cookieParser from 'cookie-parser'
import userRoute from './routes/auth.routes.js'

const app = express();


app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({extended:true}));


app.get('/',(req,res)=>{
    res.send("welcome to the backend app");
})

app.use('/api/v1',userRoute)



export default app ;