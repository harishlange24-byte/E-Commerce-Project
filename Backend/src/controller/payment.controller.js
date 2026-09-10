import razorpay from "../config/razorpay.js"
import crypto from "crypto"
import sendEmail from "../utils/sendEmail.js";
import CartModel from "../model/cart.model.js";
import mongoose from "mongoose";
import OrderModel from "../model/order.model.js";
import AddressModel from "../model/address.model.js";
import CouponModel from "../model/coupon.model.js";
import userModel from "../model/user.model.js";
import { aborted } from "util";


async function createPaymentOrder(req,res) {
 console.log("createPaymentOrder hit");

    try{     
         
        const user = req.user.id

        const cart = await CartModel.findOne({user}).populate("items.product")
        console.log(cart);

        if(!cart){
            return res.status(404).json({
                success:false,
                message:"Not FOund Cart"
            })
        }
        if(cart.items.length === 0){
    return res.status(400).json({
        success:false,
        message:"Cart is empty"
    });
}

        const totalPrice = cart.items.reduce(
            (total,item) => total+(item.product.price * item.quantity),0
        )
        
        const totalAmount = Math.max(
    totalPrice - (cart.discount || 0),
    0
);

console.log(totalPrice);
console.log(cart.discount);
console.log(totalAmount);

       const options = {
    amount: Math.round(totalAmount * 100),
    currency: "INR",
    receipt: `receipt: R${Date.now()}`
}
        const razorpayOrder = await razorpay.orders.create(options)

        return res.status(200).json({
            success:true,
            orderId : razorpayOrder.id,
            amount : razorpayOrder.amount,
            currency  : razorpayOrder.currency,
            key : process.env.RAZORPAY_KEY_ID
           
        })


       

        
    }catch(error){
        console.log(error);

       res.status(500).json({
        success:false,
        message:error.message
       })
    }
   
}







async function verifyPayment(req, res) {

    const session = await mongoose.startSession();

    try {

        session.startTransaction();

        const user = req.user.id;

        const {
            addressId,
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature
        } = req.body;

        // Duplicate Payment Check

        const existingOrder = await OrderModel.findOne({
            razorpayOrderId: razorpay_order_id,
            paymentStatus: "PAID"
        }).session(session);

        if (existingOrder) {

            await session.abortTransaction();

            return res.status(400).json({
                success: false,
                message: "Payment already verified"
            });

        }

        // Signature Verify

        const body =
            razorpay_order_id + "|" + razorpay_payment_id;

        const expectedSignature = crypto
            .createHmac(
                "sha256",
                process.env.RAZORPAY_KEY_SECRET
            )
            .update(body)
            .digest("hex");

        if (expectedSignature !== razorpay_signature) {

            await session.abortTransaction();

            return res.status(400).json({
                success: false,
                message: "Invalid Payment Signature"
            });

        }

        // Create Order

        const order =
            await createOrderAfterSuccessfullPayment(

                user,

                addressId,

                "ONLINE",

                "PAID",

                {
                    razorpayOrderId: razorpay_order_id,
                    razorpayPaymentId: razorpay_payment_id,
                    razorpaySignature: razorpay_signature
                },

                session

            );

        // Commit DB Transaction

        await session.commitTransaction();

        session.endSession();

        // Email (Transaction ke bahar)

        try {

            const currentUser =
                await userModel.findById(user);

            await sendEmail(

                currentUser.email,

                "Payment Successful",

                `
                <h2>Payment Successful</h2>

                <p>Payment ID :
                ${razorpay_payment_id}</p>

                <p>Your order has been placed successfully.</p>
                `

            );

        } catch (emailError) {

            console.log(
                "Email Error :",
                emailError.message
            );

        }

        return res.status(200).json({

            success: true,

            message: "Payment Verified",

            order

        });

    }

    catch (error) {

        if (session.inTransaction()) {

            await session.abortTransaction();

        }

        session.endSession();

        console.log(error);

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

}



async function createOrderAfterSuccessfullPayment(user,addressId,paymentMethod,paymentStatus,paymentData = {},session){


    if (
  paymentMethod === "ONLINE" &&
  paymentStatus !== "PAID"
) {
  throw new Error(
    "Online payment not completed"
  );
}
    
    const cart = await CartModel
    .findOne({user})
    .populate("items.product")
    .session(session);

    if(!cart){
   throw new Error("Cart not found");
}

if(cart.items.length === 0){
   throw new Error("Cart is empty");
}


const address = await AddressModel.findById(addressId).session(session);
if(!address){
   throw new Error("Address not found");
}
if(
   !address.user ||
   address.user.toString() !== user.toString()
){
   throw new Error("Unauthorized address");
}

for(const item of cart.items){
    if(item.quantity > item.product.stock){
        throw new Error(
            `${item.product.title} stock limit reached`
        )
    }
}

const totalPrice = cart.items.reduce(
    (total,item)=>total + item.product.price * item.quantity,0
)
const totalAmount = totalPrice-(cart.discount || 0)

const [order] = await OrderModel.create(
    [{
    user,

    items : cart.items.map(item => ({
        product : item.product._id,
        quantity : item.quantity,
        price : item.product.price
    })),

    totalAmount,

    shippingAddress : address._id,

    paymentMethod,
    paymentStatus,

    razorpayOrderId:
       paymentData.razorpayOrderId,

    razorpayPaymentId : 
    paymentData.razorpayPaymentId,
    razorpaySignature:
   paymentData.razorpaySignature,
    paymentDetails:{
   method:paymentMethod,
   amount:totalAmount,
   paidAt:
      paymentStatus === "PAID"
      ? new Date()
      : null
}
}],
{session},

)


if(cart.coupon){
    const coupon = 
    await CouponModel.findById(
        cart.coupon
    ).session(session)
    if(coupon &&
        !coupon.usedBy.some(
        id =>id.toString() === user.toString()
    )){
        
        coupon.usedBy.push(user)
        coupon.usedCount += 1;
        await coupon.save({
            session
        })
    }
}

for(const item of cart.items){
    item.product.stock -= item.quantity
    await item.product.save({session})
}

cart.items = []
cart.discount = 0
cart.coupon = null

await cart.save({session})

return order;




 }


export{
    createPaymentOrder,
    verifyPayment,
    createOrderAfterSuccessfullPayment
}
    
