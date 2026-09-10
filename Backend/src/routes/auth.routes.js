import express from 'express';
import  {registerUser,logOutUser,loginUser, profileUpdateAdmin, changePassword} from '../controller/auth.controller.js';
import {authAdmin,authUser, protect} from "../middlewares/auth.middleware.js"
import userModel from '../model/user.model.js';

const router = express.Router();




/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Register User
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - email
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *                 example: harish
 *               email:
 *                 type: string
 *                 example: harish@gmail.com
 *               password:
 *                 type: string
 *                 example: 123456
 *     responses:
 *       200:
 *         description: User registered successfully
 *       400:
 *         description: Validation error
 *       409:
 *         description: User already exists
 *       500:
 *         description: Internal server error
 */
router.post("/register", registerUser);


/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Login User
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: harish@gmail.com
 *               password:
 *                 type: string
 *                 example: 123456
 *     responses:
 *       200:
 *         description: Login successful
 *       401:
 *         description: Invalid credentials
 *       500:
 *         description: Internal server error
 */
router.post("/login", loginUser);

router.post("/logout",logOutUser);
router.get("/profile",protect,async (req,res)=>{
const user = await userModel
    .findById(req.user.id)
    .select("-password")

    res.json({
        success:true,
        user
    })
})
router.get("/Admin",authAdmin,async(req,res)=>{
    const user = await userModel
    .findById(req.user.id)
    .select("-password")
    res.json({
        success:true,
        user
    })
})
router.patch("/updateProfile",authAdmin,profileUpdateAdmin)
router.patch("/changePassword",authAdmin,changePassword)




export default router;



