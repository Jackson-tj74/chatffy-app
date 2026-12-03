import ENV from "../config/env.js"
import bcrypt from "bcrypt"
import sendWelcomeEmail  from "../emails/emailHandlers.js"
import User from "../models/user.model.js"
import generateToken from "../utils/generate.util.js"
import cloudinary from "../config/cloudnary.js"

class authControllers{

static signup = async(req,res)=>{
 
     

    try {
        const{username,email,password}=req.body
        

    if(!username || !password || !email){
        return res.status(400).json({message:"All fields are required"})
    }
    if(password.length < 6){
        return res.status(400).json({message:"Password must be greater than six strings"})
    }

    const user = await User.findOne({email})
    if(user){
        return res.status(400).json({message:"User already exist"})
    }      
     

    const hashedPassword = bcrypt.hashSync(password,10)

    const newUser = new User({
        username,
        email,
        password:hashedPassword
    });
    
        
        const saveUser =await newUser.save();
        generateToken(saveUser._id,res)

        try {

            await sendWelcomeEmail(saveUser.email,saveUser.username,ENV.clientURL)
            
        } catch (error) {
            console.log(error)
            return res.status(500).json({message:"Failed to send wellcome email",error})
        }
        
         return res.status(201).json({newUser});



    } catch (error) {
         console.log(error)
        return res.status(500).json({message:"Internal server error",error})
        
    }
   
}

static login = async(req,res)=>{
    try{
    const {email,password}=req.body
    if(!email || !password){
        return res.status(400).json({message:"All field are required"})
    }
    const user = await User.findOne({email})
    if(!user){
        return res.status(404).json({message:"User are not found"})
    }

    const isMatch = bcrypt.compareSync(password,user.password)
    generateToken(user._id,res)
    if(!isMatch){
        return res.status(401).json({message:"Invalid email or password"})
    }
     generateToken(user._id,res)
    
    return res.status(200).json({message:"user founded successfully",user})

    }catch(error){
        console.log(error)
        return res.status(500).json({message:"Internal server error"})
    }
    
}

static logout =(_,res)=>{
    try {
            res.cookie("jwt","",{
        maxAge:0,
    })
  return res.status(200).json({message:"User logout successfully"})


    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"Internal server error",error})
        
    }
}
static updateProfile = async(req,res)=>{
    try {
        const {profilePic}=req.body
        if(!profilePic)return res.status(400).json({message:"user profile picture is not found"})
         
         const userId = req.user._id
         const uploadResponse = await cloudinary.uploader.upload(profilePic)
         const updateUser = await User.findByIdAndUpdate(userId,{profilePic:uploadResponse.secure_url},{new:true})

         return res.status(200).json({message:"User profile updated sucessfully",updateUser})
            
    } catch (error) {
      console.log("Error in update user profile",error)
      return res.status(500).json({message:"Internal server error"})
        
    }
}
}

export default authControllers