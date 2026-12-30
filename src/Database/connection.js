import mongoose from "mongoose"
import {db_uri} from "../../config/config.services.js"


const connectDB=async()=>{
    try {
       if (!db_uri) {
           throw new Error("DB_URI is missing. Set DB_URI (or db_uri) in the production environment.")
       }
       await mongoose.connect(db_uri,{serverSelectionTimeoutMS:5000})
       console.log("mongodb connected successfully");        
    } catch (error) {
        console.log("mongoDB connection failed:",error);
        throw error
    }
}

export default connectDB