import express from "express"
import { addCart,getCart,removeFromCart,deleteFromCart,clearCart,totalItems,totalCartPrice} from "../controller/cart.controller.js"
import { authUser } from "../middlewares/auth.middleware.js";

const router = express.Router();
/**
 * @swagger
 * /cart:
 *   post:
 *     summary: Add product to cart
 *     tags:
 *       - Cart
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               productId:
 *                 type: string
 *                 example: 686123456789abcdef123456
 *               quantity:
 *                 type: number
 *                 example: 2
 *     responses:
 *       200:
 *         description: Product added to cart
 */
router.post("/add",authUser,addCart);
router.get("/get",authUser,getCart);
router.get("/totalItems",authUser,totalItems);
router.get("/totalPrice",authUser,totalCartPrice);
router.patch("/remove",authUser,removeFromCart);
router.delete("/delete",authUser,deleteFromCart);
router.delete("/clear",authUser,clearCart);




export default router;