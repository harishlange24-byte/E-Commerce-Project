import express from "express";
import {authUser} from "../middlewares/auth.middleware.js";
import {addWishlist,  clearWishlist, deleteFromWishlist, getWishlist } from "../controller/wishlist.controller.js";

const router = express.Router();

router.post("/:productId",authUser,addWishlist);
router.get("/get",(req,res,next)=>{
    console.log("GET WISHLIST HIT");
    next();},authUser,getWishlist);
router.delete("/delete/:productId",authUser,deleteFromWishlist);
router.delete("/clear",authUser,clearWishlist);


export default router;