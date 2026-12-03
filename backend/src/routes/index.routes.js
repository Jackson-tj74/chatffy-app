import express from "express"
import authRouter from "./auth.route.js";
import messageRouter from "./message.route.js";

const mainRouter = express.Router();

mainRouter.use("/auth",authRouter )
mainRouter.use("/message",messageRouter)

export default mainRouter