import { EventEmitter } from "node:events"
import {emailSubject, sendEmail} from "../Email/sendEmail.js"
import { template } from "../Email/html.templete.js"
export const emailEvents=new EventEmitter()

emailEvents.on("confirmEmail",async(data)=>{
    try {
       await sendEmail({
            to:data.to,
            subject:emailSubject.confirmEmail,
            html:template(data.otp,data.username,emailSubject.confirmEmail)
        }) 
    } catch (error) {
        console.log("error sending email",error);
        
    }
})

emailEvents.on("forgetPassword",async(data)=>{
    try {
       await sendEmail({
            to:data.to,
            subject:emailSubject.resetPassword,
            html:template(data.otp,data.username,emailSubject.resetPassword)
        }) 
    } catch (error) {
        console.log("error sending email",error);
        
    }
})