import jwt from "jsonwebtoken"
import { ACCESS_TOKEN_ADMIN_EXPIRE_IN, ACCESS_TOKEN_ADMIN_SECRET, ACCESS_TOKEN_USER_EXPIRE_IN, ACCESS_TOKEN_USER_SECRET, REFRESH_TOKEN_ADMIN_EXPIRE_IN, REFRESH_TOKEN_ADMIN_SECRET, REFRESH_TOKEN_USER_EXPIRE_IN, REFRESH_TOKEN_USER_SECRET } from "../../../config/config.services.js"
import { RoleEnum, signatureEnum } from "../Enum/user.Enum.js"
import { v4 as uuidv4 } from 'uuid';


export const generateToken=({payload,secretKey,options={}})=>{
    return jwt.sign(payload,secretKey,options)
}
export const verifyToken=({token,secretKey})=>{
    return jwt.verify(token,secretKey)
}
export const getsignature=({signaturelevel=signatureEnum.USER})=>{
let signature={accessSignature:undefined,refreshSignature:undefined}
switch(signaturelevel){
    case signatureEnum.ADMIN:
        signature.accessSignature=ACCESS_TOKEN_ADMIN_SECRET
        signature.refreshSignature=REFRESH_TOKEN_ADMIN_SECRET
        break;
    case signatureEnum.USER:
        signature.accessSignature=ACCESS_TOKEN_USER_SECRET
        signature.refreshSignature=REFRESH_TOKEN_USER_SECRET
        break;
    default:
        signature.accessSignature=ACCESS_TOKEN_USER_SECRET
        signature.refreshSignature=REFRESH_TOKEN_USER_SECRET
        break;
}
return signature;
}

export const getNewLoginCredentials=async(user)=>{
const signature= getsignature({
    signaturelevel:
    user.role!==RoleEnum.ADMIN?signatureEnum.USER:signatureEnum.ADMIN,
})
const jwtid=uuidv4()
const accessToken=generateToken({payload:{id:user._id},secretKey:signature.accessSignature,options:{expiresIn:user.role!=RoleEnum.ADMIN?Number(ACCESS_TOKEN_USER_EXPIRE_IN):Number(ACCESS_TOKEN_ADMIN_EXPIRE_IN),jwtid}})
const refreshToken=generateToken({payload:{id:user._id},secretKey:signature.refreshSignature,options:{expiresIn:user.role!=RoleEnum.ADMIN?Number(REFRESH_TOKEN_USER_EXPIRE_IN):Number(REFRESH_TOKEN_ADMIN_EXPIRE_IN),jwtid}})
return {accessToken,refreshToken}
}