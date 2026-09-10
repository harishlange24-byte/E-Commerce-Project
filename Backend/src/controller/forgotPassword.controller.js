import userModel from "../model/user.model.js"
import sendEmail from "../utils/sendEmail.js";

async function forgotPassword(req,res) {

    const {email} = req.body
    

    const user = await userModel.findOne({email})

    if(!user){
        return res.status(404).json({
            success:false,
            message:"User Not Found "
        })
    }

    const resetToken = user.getResetPasswordToken();
    console.log("Reset Token : ",resetToken)

    await user.save({
        validateBeforeSave:false
    })

    const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;
    

    await sendEmail({
        email:user.email,
        subject:"Password Reset",
        html:`
        <h2>Password Reset </h2>
        <p>Click below link : </p>
        <a href = "${resetUrl}">
        Reset Password
        </a>
        <p>This link expire in 15 minutes.</p>
        `
    })
    return res.status(200).json({
        success:true,
        message:"Password reset email sent"
    })
    
}

export default forgotPassword