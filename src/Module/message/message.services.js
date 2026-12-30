import { create, deleteOne, findById, findOne } from "../../Database/Models/database.repositry.js"
import MessageModel from "../../Database/Models/message.Model.js"
import UserModel from "../../Database/Models/user.Model.js"
import { NotFoundException } from "../../utils/Response/Error.Response.js"
import { SuccessResponse } from "../../utils/Response/Success.Response.js"


export const sendMessage=async(req,res)=>{
const {receiverId}=req.params
const{content}=req.body
const receiver=await findOne({model:UserModel,filter:{_id:receiverId,freezedAt:{$exists:false}}})
if(!receiver)throw NotFoundException("receiver not found or account is freezed")
const message=await create({model:MessageModel,data:[{content,receiverId}]})
return SuccessResponse({res,status:201,message:"message sent successfully",data:{message}})
}
export const getMessages=async(req,res)=>{
const {page=1,limit=10}=req.query
const receiverId=req.user._id
const skip=(page-1)*limit
const[messages,totalMessage]=await Promise.all([
    MessageModel.find({receiverId}).sort({createdAt:-1}).skip(Number(skip)).limit(Number(limit)),
    MessageModel.countDocuments({receiverId}),
])
return SuccessResponse({res,status:200,message:"inbox Retrived successfully",data:{messages,pagination:{
    currentPage:Number(page),
    totalPages:Math.ceil(totalMessage/limit),
    totalMessage
}}})
}
export const toggleRead=async(req,res)=>{
const{messageId}=req.params
const receiverId=req.user._id
const message=await findById({model:MessageModel,id:messageId})
if(!message||message.receiverId.toString()!==receiverId.toString())throw NotFoundException("message not found or unauthorized")
message.isRead=!message.isRead
await message.save()
return SuccessResponse({res,status:200,message:`message marked as ${message.isRead?"read":"unread"}`,data:{updatedMessage:message}})
}
export const toggleFavorites=async(req,res)=>{
const{messageId}=req.params
const receiverId=req.user._id
const message=await findById({model:MessageModel,id:messageId})
if(!message||message.receiverId.toString()!==receiverId.toString())throw NotFoundException("message not found or unauthorized")
message.isFavorite=!message.isFavorite
await message.save()
return SuccessResponse({res,status:200,message:message.isFavorite?"add to Favorites":"removed from favorites",data:{updatedMessage:message}})
}


export const deleteMessage = async (req, res) => {
  const user = req.user
  const { messageId } = req.params
  const message = await findById({ model: MessageModel, id:messageId })
  if (!message) {
    throw NotFoundException("message not found")
  }

  if (message.receiverId.toString() !== user._id.toString()) {
    throw UnauthorizedException("not authorized to delete this message")
  }

  await deleteOne({ model: MessageModel, filter: { _id: messageId } })
  return SuccessResponse({
    res,
    status:200,
    message: "message deleted successfully",
  })
}
export const getspecificmessage=async(req,res)=>{
  const {messageId}=req.params
  const user=req.user
  const message=await findOne({model:MessageModel,filter:{_id:messageId}})
  if(!message)throw new NotFoundException("message not found")
  if(message.receiverId.toString()!==user._id.toString())throw new UnauthorizedException("not authorized to view this message")
  return SuccessResponse({res,status:200,message:"Done",data:message})
}