import express from "express";
import { authAdmin, authUser } from "../middlewares/auth.middleware.js";
import { applyCoupon, createCoupon, deleteCoupon, getAllCoupons, getCouponById, removeCoupon, SearchCoupons, updateCoupons } from "../controller/coupon.controller.js";

const router = express.Router();

router.post("/create",authAdmin,createCoupon)
router.get("/get",getAllCoupons)
router.patch("/update/:id",authAdmin,updateCoupons)
router.post("/apply",authUser,applyCoupon)
router.delete("/remove",authUser,removeCoupon)
router.delete("/deleteCoupon/:id",authAdmin,deleteCoupon)
router.get("/getCouponById/:id",authAdmin,getCouponById)
router.get("/search",SearchCoupons)



export default router;