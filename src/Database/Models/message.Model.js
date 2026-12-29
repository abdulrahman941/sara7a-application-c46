import mongoose from "mongoose"

const messageSchema=new mongoose.Schema({
content:{type:String,required:[true,"content is Madatory"],minLength:[1,"message must be at least 1 character long"],maxLength:[500,"message connot exceed 500 character"],trim:true},
receiverId:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},
isRead:{type:Boolean,default:false},
isFavorite:{type:Boolean,default:false},

},
    {
    timestamps:true,
})
messageSchema.index({receiverId:1})

const MessageModel=mongoose.model("Message",messageSchema)

export default MessageModel