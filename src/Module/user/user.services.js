import { findByIdAndUpdate } from "../../Database/Models/database.repositry.js";
import UserModel from "../../Database/Models/user.Model.js";
import cloudinary from "../../utils/cloudinary/cloudinary.config.js";
import { BadRequestException } from "../../utils/Response/Error.Response.js";
import { SuccessResponse } from "../../utils/Response/Success.Response.js"
import { decrypt } from "../../utils/security/Encryption.secuirty.js";

export const getProfile=async(req,res)=>{
    const{user}=req
    if(req.user.phone)req.user.phone=decrypt(req.user.phone)
    return SuccessResponse({res,status:200,data:{user}})
} 
export const uploadFile=async(req,res)=>{
    return SuccessResponse({res,status:200,data:req.file})
} 
export const updateProfilePic = async (req, res) => {
  const data=await cloudinary.uploader.upload(req.file.buffer,{
    public_id:"profile_image",
    resource_type:"image",
    folder:`user/${req.user._id}/profile`
  })
  const updateduser=await findByIdAndUpdate({model:UserModel,id:req.user._id,update:{profilePic:data.secure_url}},{new:true})

  

  return SuccessResponse({ res, status: 200, message: "Done", data:{user:updateduser.profilePic} });
};