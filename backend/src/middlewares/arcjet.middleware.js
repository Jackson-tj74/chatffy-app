import aj from "../config/arcjet.js"
import {isSpoofedBot} from "@arcjet/inspect"

export const arcjectProtection = async(req,res,next)=>{
  
    try {

        const decision = aj.protect(req)
        if(decision.isDenied()){
            if(decision.reason.isRateLimit()){
                return res.status(429).json({message:"Limit request exceed,Please try again later"})
            }
        }else{
            if(decision.reason.sisBot()){
                return res.status(403).json({messsage:"Bot access denied"})
            }else{
             return res.status(403).json({message:"Faild to access policy"})
           }
           
        }
         if ((await decision).results.some(isSpoofedBot)){
            return res.status(403).json({error:"Spoofed bot detected",message:"Malicious bot activity detected"})
         }
         next()

       
        
    } catch (error) {
        console.log("arcjet protection error",error)
        next()
    }
}