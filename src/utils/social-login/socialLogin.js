import { OAuth2Client } from "google-auth-library";
import { client_id } from "../../../config/config.services.js";

export const verifyGoogleAccount=async(idToken)=>{
    const client = new OAuth2Client();
    const ticket = await client.verifyIdToken({
      idToken,
      audience:client_id,  
     });
     const payload = ticket.getPayload();
     if (!payload) throw new BadRequestException("Invalid Google token payload");
  
     return payload
   }