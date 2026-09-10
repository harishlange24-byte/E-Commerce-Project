import transporter from "../config/email.js";
import dotenv from "dotenv"
dotenv.config()

console.log(process.env.EMAIL_USER)
console.log(process.env.EMAIL_PASS)

async function sendEmail({email, subject, html}) {
   

   const info = await transporter.sendMail({
        from :` "ECommerce App"  <${process.env.EMAIL_USER}>`,
        to : email,
        subject ,
        html ,
    })

    return info;

    console.log(info)
    
}

export default sendEmail;