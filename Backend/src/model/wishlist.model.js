import mongoose, { mongo } from "mongoose";

const WishListSchema = new mongoose.Schema({

    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"users",
        unique:true,
        required:true,
    },

    products :[
    {
        type:mongoose.Schema.Types.ObjectId,
        ref:"products",

    }
]
},{
    timestamps:true
})

const wishlistModel =  mongoose.model("wishlist",WishListSchema);

export default wishlistModel;