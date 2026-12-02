
import express from "express"
import ENV from "./config/env.js";
import connectDB from "./config/db.js";
import mainRouter from "./routes/index.routes.js";
import cookieParser from "cookie-parser";
import path from "path"

const app = express();



const PORT = ENV.PORT
const __dirname = path.resolve()

app.use(express.json());
app.use(cookieParser());

if(process.env.NODE_ENV === "production"){
    app.use(express.static(path.join(__dirname,"../frontend/dist")))
    app.get("/{*splat}",(req,res)=>{
        res.sendFile(path.join(__dirname,"../frontend","dist","index.html"))
    })
    
}
app.use("/api/v1",mainRouter)
 
   
    app.listen(PORT,()=>{
    console.log(`Server is running on ${PORT}`)
     
    connectDB();
})


