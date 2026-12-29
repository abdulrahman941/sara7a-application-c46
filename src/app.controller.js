import connectDB from "./Database/connection.js"
import { authrouter,messagerouter,userrouter } from "./Module/index.js"
import { globalErrorHandler, NotFoundException } from "./utils/Response/Error.Response.js"
import { SuccessResponse } from "./utils/Response/Success.Response.js"
import cors from "cors"
import path from "path"
const bootstrap=async(app,express)=>{
    app.use(express.json())
    await connectDB()
    app.get("/",(req,res)=>{
        return SuccessResponse({res,status:201,message:"welcome from saraha app application"})
    })
    app.use("/uploads",express.static(path.resolve("./src/uploads")))
    app.use(cors({origin:"*",methods:["GET","POST","PUT","DELETE","PATCH","OPTIONS"],allowedHeaders:["Content-Type","Authorization"]}))
    app.use("/api/v1/auth",authrouter)
    app.use("/api/v1/message",messagerouter)
    app.use("/api/v1/user",userrouter)

    app.all("/*dummy",(req,res)=>{
        return NotFoundException("Not found handler!!!")
    })
    app.use(globalErrorHandler)
}


export default bootstrap