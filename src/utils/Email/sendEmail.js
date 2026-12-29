import nodemailer from "nodemailer"
import { USER_EMAIL, USER_PASS } from "../../../config/config.services.js";

export const sendEmail=async({to,subject,html}={})=>{
const transporter=nodemailer.createTransport({
host:"",
port:151,
service:"gmail",
auth:{
    user:USER_EMAIL,
    pass:USER_PASS
}
})

try {
    const info=await transporter.sendMail({
    from:`"Hemida" <${USER_EMAIL}>`,
    to,
    subject,
    html
})
} catch (error) {
console.log(error);

}

}

export const emailSubject={
confirmEmail:"confirm your Email",
resetPassword:"reset ypor password",
welcome:"welcome to Route academy",
contactUs:"contact us",

}