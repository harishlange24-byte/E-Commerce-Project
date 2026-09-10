import mongoose from "mongoose";
import bcrypt from  "bcryptjs";
import crypto from "crypto";

const userSchema = new mongoose.Schema({
    username :{
        type:String,
        required:true,
        unique:true,
    },
    email:{
        type:String,
        required:true,
        unique:true,
    },
    password:{
        type:String,
        required:true,

    },
    role:{
        type:String,
        enum:['user','admin'],
        default:'user'
    },
    resetPasswordToken:{
         type:String
    },
    resetPasswordExpire:{
        type : Date
    }
})

userSchema.methods.getResetPasswordToken = 
function(){
    const resetToken = 
    crypto.randomBytes(32)
    .toString("hex")

    this.resetPasswordToken = 
    crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex")

    this.resetPasswordExpire = 
    Date.now() + 15 * 60 * 1000

    return resetToken;
}

userSchema.methods.comparePassword = 
async function(password) {

    return await bcrypt.compare(
        password,
        this.password
    )
    
}

userSchema.pre("save",async function() {
    
    if(!this.isModified("password")){
        return;
    }

    this.password = 
        await bcrypt.hash(this.password,10)

        
})

const userModel = mongoose.model("users",userSchema);
export default userModel;