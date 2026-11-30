import express from "express"
import controllers from "../controllers/auth.controller.js";

const authRouter = express.Router();

authRouter.post("/signup",controllers.signup)
authRouter.post("/signup",controllers.login)
authRouter.post("/logout",controllers.logout)


export default authRouter 