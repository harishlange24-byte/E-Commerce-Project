import sendEmail from "../utils/sendEmail.js";
import dotenv from "dotenv"
dotenv.config();

async function  testEmail(req,res) {

   

    try{
         
        await sendEmail(
            "harishlange24@gmail.com",
            "Testing Email",
            "<h1>Email Service Working🚀</h1>"
        )

        res.status(200).json({
            success:true,
            message:"Email sent Successfully"
        })
    }catch(err){
        res.status(500).json({
            success:false,
            message:err.message
        })
    }
    
}

export {
     testEmail
}