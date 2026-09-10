import express from "express"
import { testEmail } from "../controller/emailSender.controller.js";

const router = express.Router();

router.get("/test-email", testEmail)

export default router