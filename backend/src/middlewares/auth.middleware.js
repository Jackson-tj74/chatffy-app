import jwt from "jsonwebtoken"
import ENV from "../config/env.js"
import User from "../models/user.model.js"


const protectedRoute =async(req,res,next)=>{
   
    try {
        const token = req.cookies.jwt
        if(!token){
           return res.status(401).json({message:"Unauthorized - Token is not provided"})
        }
        const decodeToken = jwt.verify(token,ENV.SECRET_KEY)
        if(!decodeToken){
            return res.status(401).json({message:"Unauthorized - Invalid token"})
        }
        const user = await User.findById(decodeToken.userId).select("-password")
        if(!user){
            return res.status(404).json({message:"User is not found"})
        }
        req.user = user
        next()
    } catch (error) {
        console.log("Error in protectedRoute middleware",error)
        return res.status(500).json({message:"Internal server error"})
    }
}
export default protectedRoute