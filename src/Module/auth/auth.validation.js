import joi from "joi";
import { generalFields } from "../../middleware/validation.middleware.js";
import { Types } from "mongoose";

export const signupSchema ={
  body:joi.object({
  username:generalFields.username.required(),
  email:generalFields.email.required(),
  password:generalFields.password.required(),
  confirmPassword:generalFields.confirmPassword,
  age:generalFields.age,
  phone:generalFields.phone,
  })
}
export const loginSchema ={
  body:joi.object({
  email:generalFields.email.required(),
  password:generalFields.password.required(),
  })
}
export const confirmEmailSchema ={
  body:joi.object({
  email:generalFields.email.required(),
  otp:generalFields.otp.required(),
  })
}
export const forgetPasswordSchema ={
  body:joi.object({
  email:generalFields.email.required(),
  })
}
export const resetPasswordSchema ={
  body:joi.object({
  email:generalFields.email.required(),
  otp:generalFields.otp.required(),
  newPassword:generalFields.newPassword.required(),
  confirmPassword:joi.ref("newPassword")
  })
}
export const updatePasswordSchema ={
  body:joi.object({
  oldPassword:generalFields.oldPassword.required(),
  newPassword:generalFields.newPassword.required(),
  confirmNewPassword:generalFields.confirmNewPassword.required(),
  })
}
export const freezeSchema ={
  params:joi.object({
  userId:joi.string().custom((value,helper)=>{return Types.ObjectId.isValid(value)||helper.message("Invalid ObjectId format")})
  })
}
export const restoreSchema ={
  params:joi.object({
  userId:joi.string().custom((value,helper)=>{return Types.ObjectId.isValid(value)||helper.message("Invalid ObjectId format")})
  })
}
export const hardDeleteSchema ={
  params:joi.object({
  userId:joi.string().custom((value,helper)=>{return Types.ObjectId.isValid(value)||helper.message("Invalid ObjectId format")})
  })
}