import express from "express"
import authControllers from "../controllers/auth.controller.js";
import protectedRoute from "../middlewares/auth.middleware.js";
import { arcjectProtection } from "../middlewares/arcjet.middleware.js";

const authRouter = express.Router();

authRouter.post("/signup",authControllers.signup)
authRouter.post("/login",authControllers.login)
authRouter.post("/logout",authControllers.logout)
authRouter.put("/update-profile",protectedRoute,authControllers.updateProfile)
authRouter.get("/get",arcjectProtection)
authRouter.get("/check",arcjectProtection,(req,res)=>{
    return res.send("hellow")
})


export default authRouter 