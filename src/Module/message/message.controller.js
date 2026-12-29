import {Router}from "express"
import * as messageservice from "./message.services.js"
import { validation } from "../../middleware/validation.middleware.js"
import * as messagevalidation from "./message.validation.js"
import { authentication} from "../../middleware/authentication.middleware.js"
import { TokenTypeEnum } from "../../utils/Enum/user.Enum.js"



const router=Router()

router.post("/send-message/:receiverId",validation(messagevalidation.sendMessageSchema),messageservice.sendMessage)
router.get("/",authentication({tokenType:TokenTypeEnum.ACCESS}),messageservice.getMessages)
router.patch("/:messageId/read",authentication({tokenType:TokenTypeEnum.ACCESS}),validation(messagevalidation.toggleReadSchema),messageservice.toggleRead)
router.patch("/:messageId/favorites",authentication({tokenType:TokenTypeEnum.ACCESS}),validation(messagevalidation.toggleFavoritesSchema),messageservice.toggleFavorites)
router.delete("/:messageId/delete",authentication({tokenType:TokenTypeEnum.ACCESS}),validation(messagevalidation.deleteMessageSchema),messageservice.deleteMessage)
router.get("/:messageId",authentication({tokenType:TokenTypeEnum.ACCESS}),validation(messagevalidation.soecificMessageSchema),messageservice.getspecificmessage)



export default router