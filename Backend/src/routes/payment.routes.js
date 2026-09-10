import express from "express"
import { createPaymentOrder, verifyPayment } from "../controller/payment.controller.js"
import { authUser } from "../middlewares/auth.middleware.js"

const router = express.Router()

router.post("/createPaymentOrder",authUser,createPaymentOrder)
router.post("/verifyPayment",authUser,verifyPayment)


export default router