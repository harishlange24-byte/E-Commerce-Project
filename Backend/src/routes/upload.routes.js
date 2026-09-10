import express from "express";
import upload from "../middlewares/upload.middleware.js";
import { uploadImage } from "../controller/upload.controller.js";
import { authAdmin } from "../middlewares/auth.middleware.js";
import uploadFile from "../service/storage.service.js";

const router  = express.Router();

router.post("/image",authAdmin,upload.single("image"),uploadImage);

export default router;