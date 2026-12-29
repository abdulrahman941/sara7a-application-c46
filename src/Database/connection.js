import mongoose from "mongoose"
import {db_uri} from "../../config/config.services.js"


const connectDB=async()=>{
    try {
       await mongoose.connect(db_uri,{serverSelectionTimeoutMS:5000})
       console.log("mongodb connected successfully");        
    } catch (error) {
        console.log("mongoDB connection failed:",error);
        
    }
}

export default connectDB