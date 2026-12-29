import {Router}from "express"
import * as authservice from "./auth.services.js"
import { authentication, authorization } from "../../middleware/authentication.middleware.js"
import { RoleEnum, TokenTypeEnum } from "../../utils/Enum/user.Enum.js"
import * as authvalidation from "./auth.validation.js"
import { validation } from "../../middleware/validation.middleware.js"
const router=Router()

router.get("/",authservice.getUser)
router.post("/signup",validation(authvalidation.signupSchema),authservice.signup)
router.patch("/confirm-email",validation(authvalidation.confirmEmailSchema),authservice.confirmEmail)
router.patch("/forgetpassword",validation(authvalidation.forgetPasswordSchema),authservice.forgetpassword)
router.patch("/resetpassword",validation(authvalidation.resetPasswordSchema),authservice.resetpassword)
router.patch("/updatepassword",authentication({tokenType:TokenTypeEnum.ACCESS}),validation(authvalidation.updatePasswordSchema),authservice.updatepassword)
router.patch("{/:userId}/freeze-account",authentication({tokenType:TokenTypeEnum.ACCESS}),authorization({accessRoles:[RoleEnum.ADMIN,RoleEnum.USER]}),validation(authvalidation.freezeSchema),authservice.freezeAccount)
router.patch("{/:userId}/restore-account",authentication({tokenType:TokenTypeEnum.ACCESS}),authorization({accessRoles:[RoleEnum.ADMIN,RoleEnum.USER]}),validation(authvalidation.restoreSchema),authservice.restoreAccount)
router.patch("/:userId/hard-delete-account",authentication({tokenType:TokenTypeEnum.ACCESS}),authorization({accessRoles:[RoleEnum.ADMIN]}),validation(authvalidation.hardDeleteSchema),authservice.hardDelete)
router.post("/login",validation(authvalidation.loginSchema),authservice.login)
router.post("/refresh-token",authentication({TokenType:TokenTypeEnum.REFRESH}),authservice.refreshToken)
router.post("/social-login",authservice.loginwithgoogle)
router.post("/logout",authentication({TokenType:TokenTypeEnum.ACCESS}),authservice.logout)




export default router