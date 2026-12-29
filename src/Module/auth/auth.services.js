import { SALT_ROUND } from "../../../config/config.services.js"
import { create, createOne, findById, findOne, findOneAndUpdate, updateOne } from "../../Database/Models/database.repositry.js"
import TokenModel from "../../Database/Models/token.Model.js"
import UserModel from "../../Database/Models/user.Model.js"
import { HashEnum } from "../../utils/Enum/security.enum.js"
import { LogoutTypeEnum, providersEnum, RoleEnum } from "../../utils/Enum/user.Enum.js"
import { emailEvents } from "../../utils/event/email.event.js"
import { generateOTP } from "../../utils/generateotp.utils.js"
import { BadRequestException, ConflictException, ForbiddenException, NotFoundException } from "../../utils/Response/Error.Response.js"
import { SuccessResponse } from "../../utils/Response/Success.Response.js"
import { decrypt, encrypt } from "../../utils/security/Encryption.secuirty.js"
import { compareHash, generateHash } from "../../utils/security/hash.security.js"
import { verifyGoogleAccount } from "../../utils/social-login/socialLogin.js"
import { getNewLoginCredentials } from "../../utils/token/token.js"
export const getUser=async(req,res)=>{
    return SuccessResponse({res,status:200,message:"welcome to Auth Router"})
}
export const signup=async(req,res)=>{
    const{username,email,password,phone}=req.body
    //check if user exists
    if(await findOne({model:UserModel,filter:{email}}))throw ConflictException("user already exists")
    const otp=await generateOTP()    
        //hash password
    const hashedpassword=await generateHash({plaintext:password,algorithm:HashEnum.Argon2})
    const encryptedphone=encrypt(phone)
    const user=await createOne({model:UserModel,data:[{username,email,password:hashedpassword,phone:encryptedphone,confirmEmailOTP:otp}]})||[]
    //send Email
    emailEvents.emit("confirmEmail",{to:email,otp,username})
    return SuccessResponse({res,status:201,message:"user signup successfully",data:{user}})
}
export const confirmEmail=async(req,res)=>{
    const{email,otp}=req.body
    const user=await findOne({model:UserModel,filter:{email,confirmEmailOTP:{$exists:true},confirmEmail:{$exists:false}}})
    if(!user)throw NotFoundException("user not found")
    if(user.confirmEmailOTP!==String(otp))throw BadRequestException("Invalid otp")
    await updateOne({model:UserModel,filter:{email},update:{confirmEmail:Date.now(),$unset:{confirmEmailOTP:true}}})
    return SuccessResponse({res,status:200,message:"user confirmed successfully"})
}
export const login=async(req,res)=>{
    const{email,password}=req.body
    //check if user exists
    const user=await findOne({model:UserModel,filter:{email,confirmEmail:{$exists:true}}})
    if(!user)throw NotFoundException("user not found")
        //compare hash
    const ismatch=await compareHash({plaintext:password,ciphertext:user.password,algorithm:HashEnum.Argon2})
    if(!ismatch)throw BadRequestException("invalid credentials")
    const token=await getNewLoginCredentials(user)
    if(user.phone)user.phone=decrypt(user.phone)
    return SuccessResponse({res,status:200,message:"user login successfully",data:{token}})
}
export const refreshToken=async(req,res)=>{
    const{user}=req
    const {accessToken}=await getNewLoginCredentials(user)
    return SuccessResponse({res,status:200,message:"token refreshed successfully",data:{token:accessToken}})
}
export const loginwithgoogle=async(req,res)=>{
    const{idToken}=req.body
    const  {email,email_verified,given_name,family_name,picture} =await verifyGoogleAccount(idToken)
    if(!email_verified)throw new BadRequestException("email not verified")
    const user=await UserModel.findOne({filter:{email}})   
    if(user){
      //login
      if(user.provider==providersEnum.GOOGLE){
        const credentials=await getNewLoginCredentials(user)
       return SuccessResponse({res,status:200,message:"Login successfully",data:{credentials}})
      }
    }
    //create user
    const createdUsers=await UserModel.create([{
      firstName:given_name,
      lastName:family_name,
      email,
      profilePicture:picture,
      provider:providersEnum.GOOGLE,

    }])
    const newuser=createdUsers[0]
    if (!newuser) throw new BadRequestException("Failed to create Google user");
     const credentials=await getNewLoginCredentials(newuser)
       return SuccessResponse({res,status:201,message:"Login successfully",data:{credentials}}
       )
}
export const logout=async(req,res)=>{
const{flag}=req.body

let status=200
switch(flag){
    case LogoutTypeEnum.logout:        
    await create({model:TokenModel,data:[{jti:req.decoded.jti,userId:req.user._id,expiresIn:Date.now()-req.decoded.exp}]})
    status=201  
    break
     case LogoutTypeEnum.logoutFromAll:
    await updateOne({model:UserModel,filter:{_id:req.user._id},update:{changeCredentialsTime:Date.now()}})
     status=200  
     break

}
return SuccessResponse({res,status:status,message:"Logout successfully"})


}
export const forgetpassword=async(req,res)=>{
    const{email}=req.body
    const otp=generateOTP()
    const user=await findOneAndUpdate({model:UserModel,filter:{email,confirmEmail:{$exists:true},provider:providersEnum.SYSTEM},update:{forgetPasswordOTP:otp}})
    if(!user)throw NotFoundException("user not found")
    emailEvents.emit("forgetPassword",{to:email,username:user.firstName,otp})
    return SuccessResponse({res,status:200,message:"send to verification code to email successfully"})
}
export const resetpassword=async(req,res)=>{
    const{email,otp,newPassword}=req.body
   const user=await findOne({model:UserModel,filter:{email,provider:providersEnum.SYSTEM,confirmEmail:{$exists:true},forgetPasswordOTP:{$exists:true}}})
   if(!user)throw NotFoundException("user not found")
   if(user.forgetPasswordOTP!==otp)throw BadRequestException("Invalid otp")
    const hashedNewPassword=await generateHash({plaintext:newPassword,saltRounds:SALT_ROUND,algorithm:HashEnum.Argon2})
    await updateOne({model:UserModel,filter:{email},update:{password:hashedNewPassword,$unset:{forgetPasswordOTP:true}}})
    return SuccessResponse({res,status:200,message:"password reset successfully"})
}
export const updatepassword=async(req,res)=>{
    const {oldPassword,newPassword}=req.body
    const isValidOldPassword=await compareHash({plaintext:oldPassword,ciphertext:req.user.password,algorithm:HashEnum.Argon2})
    if(!isValidOldPassword)throw BadRequestException("Invalid Credentials")
    const hashedPassword=await generateHash({plaintext:newPassword,saltRounds:SALT_ROUND,algorithm:HashEnum.Argon2})
    await updateOne({model:UserModel,filter:{_id:req.user._id},update:{password:hashedPassword}})
    return SuccessResponse({res,status:200,message:"password update successfully"})
}
export const freezeAccount=async(req,res)=>{
    const {userId}=req.params
    const targetUserId=userId||req.user._id
    if(targetUserId.toString()!==req.user._id.toString()&&req.user.role!==RoleEnum.ADMIN) throw ForbiddenException("you are not authorized to freeze this account")
    const updatedUser=await findOneAndUpdate({model:UserModel,filter:{_id:targetUserId,freezedAt:{$exists:false}},update:{freezedBy:req.user._id,freezedByRole:req.user.role,freezedAt:new Date(),$unset:{restoredBy:true,restoredAt:true}}})
    if(!updatedUser)throw NotFoundException("user not found or account is already forezn")
    return SuccessResponse({res,status:200,message:"frozen successfully",data:{updatedUser}})
}
export const restoreAccount=async(req,res)=>{
     const {userId}=req.params
    const targetUserId=userId||req.user._id
    const user=await findById({model:UserModel,id:targetUserId})
    if(!user ||!user.freezedAt)throw NotFoundException("user not found or account is not frozen")
        if(user.freezedByRole===RoleEnum.ADMIN){
            if(req.user.role!==RoleEnum.ADMIN)throw ForbiddenException("this account was frozen by an admin.only an admin can restore it")
        }else{
        if(targetUserId.toString()!==req.user._id.toString()&&req.user.role!==RoleEnum.ADMIN)throw ForbiddenException("you are not authorized to restore this account")
        }
    const updatedUser=await findOneAndUpdate({model:UserModel,filter:{_id:targetUserId},update:{restoredAt:new Date(),restoredBy:req.user._id,$unset:{freezedAt:true,freezedBy:true,freezedByRole:true}}})

    
    return SuccessResponse({res,status:200,message:"restored successfully",data:{updatedUser}})
}
export const hardDelete=async(req,res)=>{
    const{userId}=req.params
    const results=await deleteOne({model:UserModel,filter:{_id:userId}})
    if(!results.deletedCount)throw NotFoundException("user not found")
    return SuccessResponse({res,status:200,message:"user deleted successfully"})
}
