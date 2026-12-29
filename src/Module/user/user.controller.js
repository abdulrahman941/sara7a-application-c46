import {Router}from "express"
import * as userservice from "./user.services.js"
import { TokenTypeEnum } from "../../utils/Enum/user.Enum.js"
import { authentication } from "../../middleware/authentication.middleware.js"
import { fileValidation, localFileUpload } from "../../utils/multer/Local.multer.js"
import { cloudFileUpload } from "../../utils/multer/cloud.multer.js"

const router=Router()
router.get("/profile",authentication({tokenType:TokenTypeEnum.ACCESS}),userservice.getProfile)
router.patch("/upload-file",authentication({tokenType:TokenTypeEnum.ACCESS}),localFileUpload({customPath:"users",validation:[...fileValidation.images]}).single("attachments"),userservice.uploadFile)
router.patch("/updateProfilePic",authentication({tokenType:TokenTypeEnum.ACCESS}),cloudFileUpload({validation:[...fileValidation.images]}).single("attachments"),userservice.updateProfilePic)






export default router