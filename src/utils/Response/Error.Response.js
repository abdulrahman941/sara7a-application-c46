import { NODE_ENV } from "../../../config/config.services.js"


export const ErrorResponse=({message="Error",status=400,extra=undefined})=>{
const error=new Error(typeof message==="string"?message:message?.message)
error.status=status
error.extra=extra
throw error
}

export const BadRequestException=(message="BadRequestException",extra=undefined)=>{
    return ErrorResponse({message,status:400,extra})
}
export const ConflictException=(message="ConflictException",extra=undefined)=>{
    return ErrorResponse({message,status:409,extra})
}
export const NotFoundException=(message="NotFoundException",extra=undefined)=>{
    return ErrorResponse({message,status:404,extra})
}
export const UnauthorizedException=(message="UnauthorizedException",extra=undefined)=>{
    return ErrorResponse({message,status:401,extra})
}
export const ForbiddenException=(message="ForbiddenException",extra=undefined)=>{
    return ErrorResponse({message,status:403,extra})
}
export const ToManyRequestsException=(message="ToManyRequestsException",extra=undefined)=>{
    return ErrorResponse({message,status:429,extra})
}
export const InternalServerErrorException = (message="InternalServerError",extra=undefined)=>{   
      return ErrorResponse({message,status:500,extra})
      }   


export const globalErrorHandler=(err,req,res,next)=>{
    const status=err.status ??500
    if(NODE_ENV==="development"){
    console.log(stack,err); 
    return res.status(status).json({message:err.message,stack:err.stack,status,extra:err.extra})
    }else{
    console.log(stack,err); 
    return res.status(status).json({message:err.message,status,extra:err.extra})    
    }
}