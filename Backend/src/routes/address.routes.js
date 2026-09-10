import express from "express";
import { createAddress, deleteAddress, getAddress, updateAddress } from "../controller/address.controller.js";
import {authUser} from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/createAddress",authUser,createAddress);
router.get("/getAddress",authUser,getAddress);
router.patch("/updateAddress/:id", authUser,updateAddress);
router.delete("/deleteAddress/:id",authUser,deleteAddress);

export default router;