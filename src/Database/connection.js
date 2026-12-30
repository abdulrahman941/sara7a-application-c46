import mongoose from "mongoose"
import {db_uri} from "../../config/config.services.js"


const connectDB=async()=>{
    try {
       if (!db_uri) {
           throw new Error("A valid MongoDB URI is missing. Set DB_URI or MONGODB_URI to a mongodb:// or mongodb+srv:// connection string.")
       }
       await mongoose.connect(db_uri,{serverSelectionTimeoutMS:5000})
       console.log("mongodb connected successfully");        
    } catch (error) {
        console.log("mongoDB connection failed:",error);
        throw error
    }
}

export default connectDB