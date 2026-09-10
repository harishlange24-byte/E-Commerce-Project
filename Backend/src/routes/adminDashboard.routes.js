import express from "express"
import { dashboardSummary, getLowStockProduct, getMonthlyRevenue, getRecentOrders, topSellingProduct } from "../controller/adminDashboard.controller.js";
import {authAdmin} from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/dashboard",authAdmin,dashboardSummary);
router.get("/recentOrders",authAdmin,getRecentOrders);
router.get("/topSellingProduct",topSellingProduct);
router.get("/monthlyRevenue",authAdmin,getMonthlyRevenue);
router.get("/getLowStockProduct",authAdmin,getLowStockProduct);

export default router