import mongoose  from "mongoose";

const CartSchema = new mongoose.Schema({

    user :{
        type: mongoose.Schema.Types.ObjectId,
        ref:"users",
        unique:true
    },
    items:[
        {
        product:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"products"
        },
        quantity:{
              type:Number,
              default:1
        }
    },
],
   coupon:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"coupons",
    default:null
},
discount:{
    type:Number,
    default:0
},
appliedCoupon:{
    code:String,
    discount:Number
}
});

const CartModel = new mongoose.model("cart",CartSchema);
export default CartModel;