import express from "express"
import messageControllers from "../controllers/message.controller.js";
import protectedRoute from "../middlewares/auth.middleware.js";


const messageRouter = express.Router();

messageRouter.get("/getAllContactedUser",protectedRoute,messageControllers.getAllContactedUser)
messageRouter.get("/chats/:id",protectedRoute,messageControllers.geAllMessagesById)
messageRouter.get("/getPatterns",protectedRoute,messageControllers.getChatPatterns)
messageRouter.post("/send/:id",protectedRoute,messageControllers.geAllMessagesById)

export default messageRouter