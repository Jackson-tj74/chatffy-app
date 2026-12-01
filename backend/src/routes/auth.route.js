import express from "express"
import controllers from "../controllers/auth.controller.js";
import protectedRoute from "../middlewares/auth.middleware.js";

const authRouter = express.Router();

authRouter.post("/signup",controllers.signup)
authRouter.post("/signup",controllers.login)
authRouter.post("/logout",controllers.logout)
authRouter.put("/update-profile",protectedRoute,controllers.updateProfile)


export default authRouter 