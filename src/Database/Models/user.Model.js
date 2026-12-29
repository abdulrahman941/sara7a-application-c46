import mongoose from "mongoose"
import { GenderEnum, providersEnum, RoleEnum } from "../../utils/Enum/user.Enum.js"

const userSchema=new mongoose.Schema({
firstName:{type:String,required:[true,"firstName is mandatry"],minLength:2,maxLength:25},
lastName:{type:String,required:[true,"lastName is mandatry"],minLength:2,maxLength:25},
email:{type:String,required:true,unique:true},
password:{type:String,function(){
    return this.provider==providersEnum.SYSTEM
}},
DOB:{type:Date},
phone:{type:String},
gender:{type:Number,enum:Object.values(GenderEnum),default:GenderEnum.MALE},
role:{type:Number,enum:Object.values(RoleEnum),default:RoleEnum.USER},
provider:{type:Number,enum:Object.values(providersEnum),default:providersEnum.SYSTEM},
confirmEmail:{type:Date},
confirmEmailOTP:{type:String},
forgetPasswordOTP:{type:String},
profilePic:{type:String,default:null},
coverPictures:[String],
changeCredentialsTime:Date,
freezedBy:{type:mongoose.Schema.Types.ObjectId,ref:"User"},
freezedAt:Date,
freezedByRole:{type:Number,enum:Object.values(RoleEnum)},
restoredBy:{type:mongoose.Schema.Types.ObjectId,ref:"User"},
restoredAt:Date,
},
    {
    timestamps:true,
    toObject:{virtuals:true},
    toJSON:{virtuals:true}
})

userSchema.virtual("username").set(function(value){
    const[firstName,lastName]=value?.split(" ") ||[]
    this.set({firstName,lastName})
}).get(function(){
    return this.firstName+" "+this.lastName
})
const UserModel=mongoose.model("User",userSchema)

export default UserModel