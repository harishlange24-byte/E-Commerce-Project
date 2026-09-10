

import mongoose from "mongoose";

const OrderSchema  = new mongoose.Schema({

    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"users",
        
        
    },
    items:[
        {
            product:{
                type:mongoose.Schema.Types.ObjectId,
                ref:"products",
            },
            quantity:{
                type:Number,
                required:true,

            },
            price:{
                    type:Number,
                    required:true,
            }
        }
    ],

    totalAmount : {
        type:Number,
        required:true,
        
    },
    
shippingAddress:{
    type: mongoose.Schema.Types.ObjectId,
    ref: "addresses",
    required: true
},

    
    paymentMethod:{
        type:String,
        enum:[
            "COD","ONLINE"
        ],
        default : "COD"

    },
    orderStatus:{
        type:String,
        enum:[
            "PLACED",
            "PROCESSING",
            "SHIPPED",
            "DELIVERED",
            "CANCELLED"
        ],
        default : "PLACED"

    },
    paymentStatus:{
           type : String,
           enum : ["PENDING","PAID","FAILED"],
           default : "PENDING"
    },
    razorpayOrderId  : String,
    razorpaySignature : String,
    razorpayPaymentId : String,
    paymentDetails:{
        method : String,
        paidAt : Date,
        amount : Number
    }
   
},
{
    timestamps:true
})

const OrderModel = new mongoose.model("orders",OrderSchema);
export default OrderModel;