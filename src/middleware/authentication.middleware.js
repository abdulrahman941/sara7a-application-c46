import { findById, findOne } from "../Database/Models/database.repositry.js";
import TokenModel from "../Database/Models/token.Model.js";
import UserModel from "../Database/Models/user.Model.js";
import { signatureEnum, TokenTypeEnum } from "../utils/Enum/user.Enum.js";
import { ForbiddenException, NotFoundException, UnauthorizedException } from "../utils/Response/Error.Response.js";
import { getsignature, verifyToken } from "../utils/token/token.js";

export const decodedToken=async({authorization,tokenType=TokenTypeEnum.ACCESS})=>{
const [Bearer,token]=authorization.split(" ")||[]
let signature= getsignature({
    signaturelevel:Bearer==="ADMIN"?signatureEnum.ADMIN:Bearer==="USER"?signatureEnum.USER:new Error("Invalid Signature Level")
})
const decoded=verifyToken({token,secretKey:tokenType===TokenTypeEnum.ACCESS?signature.accessSignature:signature.refreshSignature})
//check if token is revoked---->logout
if(await findOne({model:TokenModel,filter:{jti:decoded.jti}}))throw UnauthorizedException({message:"token is revoked"})
const user=await findById({model:UserModel,id:decoded.id})
if(!user)throw NotFoundException("user not found")
const changeCredentialsTime = user.changeCredentialsTime
    ? Math.floor(user.changeCredentialsTime.getTime() / 1000)
    : 0
if (changeCredentialsTime > decoded.iat) throw UnauthorizedException("Token is Expired")

return {user,decoded};
}
//auth middleware
export const authentication=({tokenType=TokenTypeEnum.ACCESS})=>{

    return async(req,res,next)=>{
        const{user,decoded}=await decodedToken({authorization:req.headers.authorization,tokenType})||{}
       req.user=user
       req.decoded=decoded
       return next()

    }
}
export const authorization=({accessRoles=[]})=>{

    return async(req,res,next)=>{
    if(!accessRoles.includes(req.user.role))throw ForbiddenException("Unauthorized Access")
    return next()
    }
}