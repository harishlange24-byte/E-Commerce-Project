import express from "express"
import forgotPassword from "../controller/forgotPassword.controller.js"
import resetPassword from "../controller/resetPassword.controller.js"
const router = express.Router()

router.post("/forgot-password",forgotPassword)
router.post("/reset-password/:token",resetPassword)

export default router