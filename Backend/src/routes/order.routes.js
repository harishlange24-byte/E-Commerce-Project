import express from "express"
import { authAdmin, authUser } from "../middlewares/auth.middleware.js";
import { cancelOrder, getAllOrdersByAdmin, getOrderDetails, getOrderDetailsByAdminThroughId, getOrderDetailsById, placeOrder, updateOrderStatus } from "../controller/order.controller.js";

const router = express.Router();
/**
 * @swagger
 * /orders:
 *   post:
 *     summary: Place an order
 *     tags:
 *       - Orders
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               addressId:
 *                 type: string
 *                 example: 686123456789abcdef123456
 *               paymentMethod:
 *                 type: string
 *                 example: COD
 *     responses:
 *       201:
 *         description: Order placed successfully
 */
router.post("/placeOrder",authUser,placeOrder);
router.get("/ordersDetail",authUser,getOrderDetails);
router.get("/orderDetailById/:id",authUser,getOrderDetailsById);
router.get("/orderDetailByAdmin",authAdmin,getAllOrdersByAdmin);
router.patch("/updateOrderStatus/:id",authAdmin,updateOrderStatus);
router.patch("/cancelOrder/:id",authUser,cancelOrder);
router.get("/orderDetailByAdminThroughId/:id",authAdmin,getOrderDetailsByAdminThroughId)


export default router;