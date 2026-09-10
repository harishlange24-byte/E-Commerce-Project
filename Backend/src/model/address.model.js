import mongoose from "mongoose";

const AddressSchema  = new mongoose.Schema({

    user :{
        type: mongoose.Schema.Types.ObjectId,
        ref : "users",
        required : true
    },
    fullName:{
        type:String,
        required:true,
    },
    phone:{
        type:String,
        required:true,
        
    },
    addressLine1 :{
        type : String,
        required : true,
    },
    addressLine2:{
        type:String,
      
    },
    city:{
        type:String,
        required : true
    },
    state:{
        type:String,
        required:true
    },
    pincode:{
        type:String,
        required:true,
    },
    country:{
        type:String,
        default:"India"
    }

},{
    timsestamps:true
}
)


const AddressModel = new mongoose.model("addresses",AddressSchema);
export default AddressModel;