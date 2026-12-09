import { User } from "../models/user.model.js";


const cookieOptions = {
    httpOnly:true ,
    secure:process.env.NODE_ENV ==='production',
    sameSite:'strict',
    maxAge:7*24*60**1000 // 7 days
}



// Register controller
export const registerUser = async (req , res)=>{
    try {
        const  {name ,email,password ,role} = req.body;
        if(!name || !email || !password ){
            return res.status(400).json({
                message:"All fields are reqired "
            })
        }

        const normalizedEmail = email.trim().toLowerCase();
        const existingUser = await User.findOne({email:normalizedEmail});

        if(existingUser){
            return res.status(409).json({
                message:"User already exists"
            })
        }

        const user = await User.create({
            name,
            email:normalizedEmail,
            password,
            role:role ||'member',
        })

        return res.status(201).json({
            success:true,
            message:"Account created successfully ! Plesase login",
            user:{
                _id:user._id,
                name:user.name,
                email:user.email,
                role:user.role,
                

            }
        })
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:"Internal server error",
            error:error.message
        })
    }
}



// login controller and generate access and refresh token
export const loginUser = async (req ,res)=>{
    try {
        const {email ,password}=req.body ;

        if(!email || !password){
            return res.status(400).json({
                message:"Email and password required"
            })
        }
        const user = await User.findOne({email:email.trim().toLowerCase()}).select('+password');

        if(!user){
            return res.status(401).json({
                message:"Invalid email and password"
            })
        }

        const isPasswordValid =await user.comparePassword(password);
        if(!isPasswordValid){
            return res.status(401).json({
                message:"Invalid password"
            })
        }

        const accessToken = user.generateAccessToken();
        const refreshToken = user.generateRefreshToken();

        //refresh token ko db main save krna
        user.refreshToken = refreshToken;
        await user.save({validateBeforeSave:false});

        return res.status(200).json({
            message:"Logged in successfully",
            user:{
                _id:user._id,
                name:user.name,
                email:user.email,
                role:user.role
            },
            accessToken,
        })
    } catch (error) {
        console.log("Login error",error)
        return res.status(500).json({
            message:"Internal server error"
        })
    }
}


export const logoutUser = async (req , res)=>{
   try {
    const incomingRefreshToken = req.cookies?.refreshToken ;

    if(incomingRefreshToken){
        await User.findOneAndUpdate(
            {refreshToken:incomingRefreshToken},
            {$unset:{refreshToken:1}}
        )
    }

   return res
      .status(200)
      .clearCookie('refreshToken', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
      })
      .json({ message: 'Logged out successfully' });
   } catch (error) {
    return res.status(500).json({ 
        success:false ,
        message: 'Internal server error' });
   }
}