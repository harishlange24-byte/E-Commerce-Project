import express from "express";
import dotenv from "dotenv"
dotenv.config()
import authRoutes from './routes/auth.routes.js';
import cookieParser from "cookie-parser";
import uploadRoutes from "./routes/upload.routes.js";
import productRoutes from "./routes/product.routes.js";
import cartRoutes from "./routes/cart.routes.js";
import addressRoutes from "./routes/address.routes.js";
import orderRoutes from "./routes/order.routes.js";
import wishlistRoutes from "./routes/wishlist.routes.js";
import adminRoutes from "./routes/adminDashboard.routes.js"
import emailRoutes from "./routes/email.routes.js";
import passwordRoutes from "./routes/password.routes.js";
import couponRoutes from "./routes/coupon.routes.js";
import paymentRoutes from "./routes/payment.routes.js";
import cors from "cors";



console.log(process.env.EMAIL_USER)
console.log(process.env.EMAIL_PASS)

const app = express();

app.use(express.json());
app.use(cookieParser());
const allowedOrigins = [
  "http://localhost:5173",
  "https://e-commerce-project-two-nu.vercel.app",
];

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use('/api/auth', authRoutes);
app.use('/api/password',passwordRoutes);
app.use('/api/product',productRoutes);
app.use('/api/cart',cartRoutes);
app.use('/api/address',addressRoutes);
app.use('/api/upload',uploadRoutes);
app.use('/api/order',orderRoutes);
app.use('/api/wishlist',wishlistRoutes);
app.use('/api/admin',adminRoutes);
app.use('/api/email',emailRoutes);
app.use('/api/coupon',couponRoutes);
app.use('/api/payment',paymentRoutes);

export default app;

