import express from 'express';
import {authAdmin,authUser} from "../middlewares/auth.middleware.js"
import {CreateProduct,DeleteById,getAllProducts, getProductById,updateProduct,searchProduct, giveReview, getReview, deleteReview, FilterProduct}  from "../controller/product.controller.js"


const router = express.Router();

/**
 * @swagger
 * api/product/create:
 *   post:
 *     summary: Create a new product
 *     tags:
 *       - Products
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *               stock:
 *                 type: number
 *               category:
 *                 type: string
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *        201:
 *         description: Product created
 */
router.post("/create",authAdmin,CreateProduct);
/**
 * @swagger
 * api/product/products:
 *   get:
 *     summary: Get all products
 *     tags:
 *       - Products
 *     responses:
 *       200:
 *         description: List of products
 */
router.get("/products",getAllProducts);
router.get("/search",searchProduct);
router.get("/filter",FilterProduct)

router.get("/:id",getProductById);
router.patch("/update/:id",authAdmin,updateProduct);
router.delete("/delete/:id",authAdmin,DeleteById);

router.post("/giveReview/:id",authUser,giveReview);
router.get("/getReview/:id",getReview);
router.delete("/deleteReview/:id",authUser,deleteReview);




export default router;