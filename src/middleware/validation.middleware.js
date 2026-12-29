import Joi from "joi";
import { BadRequestException } from "../utils/Response/Error.Response.js";
import { GenderEnum, providersEnum, RoleEnum } from "../utils/Enum/user.Enum.js";
import { Types } from "mongoose";

export const generalFields={
    username: Joi.string().min(2).max(25).message({"string.min":"username must be at least 2 characters long","string.max":"username must be at most 25 characters long","any.required":"username is required"}),
      email: Joi.string().email({ tlds: { allow: ["com", "net", "org", "edu"] }, minDomainSegments: 2 }).message({"string.email":"Invalid email format","any.required":"email is required"}),
      password: Joi.string().alphanum().message({"string.alphanum":"Password must be alphanumeric","any.required":"password is required"}),
      confirmPassword: Joi.ref("password"),
      age: Joi.number().integer().positive().min(18).max(60),
      phone: Joi.string().pattern(/^(\+20|020|0)?1[0125][0-9]{8}$/).message({"string.pattern.base":"Invalid phone number format"}),
      id: Joi.string().custom((value, helper) => {
        return Types.ObjectId.isValid(value)||helper.message("Invalid Object format")
      }),
      gender: Joi.string().valid(...Object.values(GenderEnum)),
      role: Joi.string().valid(...Object.values(RoleEnum)),
      provider: Joi.string().valid(...Object.values(providersEnum)),
      DOB:Joi.string().isoDate(),
      confirmEmail:Joi.string().isoDate(),
      profilePic:Joi.string(),
      coverPictures:Joi.array().items(Joi.string()),
      otp:Joi.string().pattern(/^\d{6}$/),
      newPassword:Joi.string().alphanum().message({"string.alphanum":"Password must be alphanumeric","any.required":"password is required"}),
      oldPassword: Joi.string().alphanum().message({"string.alphanum":"Password must be alphanumeric","any.required":"password is required"}),
      confirmPassword: Joi.ref("password"),
      confirmNewPassword: Joi.string().valid(Joi.ref("newPassword")),}
export const validation = (schema) => {
  return (req, res, next) => {
    for (const key of Object.keys(schema)) {
        const validationError=[]
        const validationResult = schema[key].validate(req[key], { abortEarly: false });
        if (validationResult.error) {
            validationError.push({key,details: validationResult.error.details });
        }
        if (validationError.length) {
        throw BadRequestException("validationError", validationError);
    }
    }
    
    return next();
  }
}
