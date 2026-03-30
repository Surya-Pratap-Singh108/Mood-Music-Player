const userModel=require('../models/user.model');
const jwt=require('jsonwebtoken');
const bcrypt=require('bcryptjs');
const blacklistModel = require('../models/blacklist.model');
const redis=require('../config/cache');
async function registerController(req,res){
    const {username,email,password}=req.body;
    const isUserAlreadyExists=await userModel.findOne({
        $or:[{username},{email}]

    })
    if(isUserAlreadyExists){
        return res.status(400).json({
            message:
            "user already  register=>" +
            (isUserAlreadyExists.email === email
            ? "email Already registered"
            : "username already registered")

        })
    }
    const hash=await bcrypt.hash(password,10);

    const user=await userModel.create({
        username,
        email,
        password:hash
    })

    const token=jwt.sign({
        id:user._id,
        username
    },process.env.JWT_SECRET,{
        expiresIn:'3d'
    })
    res.cookie('token',token);
    res.status(201 ).json({
            message:"User registered successfully!!",
            user:{
                id:user._id,
                username:user.username,
                emails:user.email,
            }

        })
}
async function loginController(req,res){
    const {username,email,password}=req.body;
    const user=await userModel.findOne({
        $or:[{username},{email}]
    }).select('+password');
    if(!user){
        return res.status(400).json({
            message:"Invalid Credentials",

        })
    }
    const isPasswordValid=await bcrypt.compare(password,user.password);
        if(!isPasswordValid){
            return res.status(400).json({
            message:"Invalid Credentials",

        })
        }
        const token=jwt.sign({
        id:user._id,
        username
    },process.env.JWT_SECRET,{
        expiresIn:'3d'
    })
    res.cookie('token',token);
    res.status(201 ).json({
            message:"User Login successfully!!",
            user:{
                id:user._id,
                username:user.username,
                email:user.email,
            },

        })

}
async function getmeController(req,res){
    const user=await userModel.findById(req.user.id);

    res.status(200 ).json({
            message:"User Fetched successfully!!",
            user,
        })


}

async function logoutController(req,res){
    const token=req.cookies.token;
    res.clearCookie('token');

    await redis.set(token, Date.now().toString(),'EX',60*60);
    
     res.status(200 ).json({
            message:"User Logout successfully!!",
        })
}
module.exports={
    registerController,
    loginController,
    getmeController,
    logoutController
}