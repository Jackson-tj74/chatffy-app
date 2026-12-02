import express from "express"
import controllers from "../controllers/auth.controller.js";
import protectedRoute from "../middlewares/auth.middleware.js";
import { arcjectProtection } from "../middlewares/arcjet.middleware.js";

const authRouter = express.Router();

authRouter.post("/signup",controllers.signup)
authRouter.post("/login",arcjectProtection,controllers.login)
authRouter.post("/logout",controllers.logout)
authRouter.put("/update-profile",protectedRoute,controllers.updateProfile)
authRouter.get("/get",arcjectProtection)
authRouter.get("/check",arcjectProtection,(req,res)=>{
    return res.send("hellow")
})


export default authRouter 