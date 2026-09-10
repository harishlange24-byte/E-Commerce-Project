import mongoose from "mongoose";

const CouponSchema = new mongoose.Schema({

    title:{
        type:String,
        require:true,
        trim:true,
    },
    code:{
        type:String,
        required:true,
        unique:true,
        uppercase:true,
        trim:true
    },
    description:{
             type:String,

    },
    discountType:{
           type:String,
           enum:["PERCENTAGE","FIXED"],
           required:true
    },
    discountValue:{
           type:Number,
           required:true
    },
    minimumOrderAmount:{
         type:Number,
         default:0
    },
     maximumDiscount:{
    type:Number,
    default:0
  },

  usageLimit:{
    type:Number,
    default:1
  },

  usedCount:{
    type:Number,
    default:0
  },

  isActive:{
    type:Boolean,
    default:true
  },
    startingDate:{
        type:Date,
        required:true
    },
    expiryDate:{
        type:Date,
        required:true,
    },
    usedBy:[
  {
    type:mongoose.Schema.Types.ObjectId,
    ref:"users"
  }
]

},{
    timestamps:true
})

const CouponModel = mongoose.model("coupon",CouponSchema);
export default  CouponModel;