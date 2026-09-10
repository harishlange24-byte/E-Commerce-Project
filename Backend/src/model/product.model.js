import mongoose, { mongo }  from "mongoose";

const ProductSchema = new mongoose.Schema({
    title :{
        type:String,
        required:true,
        
    },
    
    description : {
        type:String,
        required:true,

    },
    size:{
         type:String,
         enum:["S","M","L","XL","XXL"]
    },
    price :{
        type:Number,
        required:true
    },
    stock:{
        type:Number,
        default:0
    },
    category:{
        type:String,
        required:true
    },
      image: {
        type: String,
      
    },

    imageFileId: {
        type: String,
       
    },
     isActive:{
        type:Boolean,
        default:true
    },
    reviews:[
        {
        user:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"users",
            required:true,
        },
        ratings:{
            type:Number,
            required:true,
            min:1,
            max:5,
        },
        comments:{
            type:String,
            required:true,
        }
    }
    ],
    numReviews:{
        type:Number,
        default:0,
    },
    averageRatings:{
        type:Number,
        default:0,
    }
},
{
        timestamps:true
    }
);

const ProductModel = mongoose.model("products",ProductSchema);
export default ProductModel;