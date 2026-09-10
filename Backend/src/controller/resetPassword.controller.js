import userModel from "../model/user.model.js"
import crypto from "crypto"
import sendEmail from "../utils/sendEmail.js"

async function resetPassword(req,res) {
try{
    const {password} = req.body

    const resetPasswordToken = 
    crypto
    .createHash("sha256")
    .update(req.params.token)
    .digest("hex")

    const user = await userModel.findOne({
        resetPasswordToken,
        resetPasswordExpire:{
            $gt: Date.now()
        }

    })

    if(!user){
        return res.status(404).json({
            success:false,
            message:"Not Found Email"
        })
    }
    user.password = password 
    user.resetPasswordToken = undefined
    user.resetPasswordExpire = undefined

    await user.save()

    await sendEmail(
        user.email,
        "Password Chnaged",
        `
        <h2>Password Updated</h2>
        <p>Your password has been changed successfully</p>
        <p>If this wasn't you , contact support immediately.</p>
        `
    )

    return res.status(200).json({
        success:true,
        message:"Password Reset Successfully"
    })

    
}catch(err){
    res.status(500).json({
        success:false,
        message:err.message
    })
}
}

export default resetPassword