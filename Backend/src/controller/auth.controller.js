import userModel from "../model/user.model.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt"
import sendEmail from "../utils/sendEmail.js";



const generateToken = (user)=>{
  
    return  jwt.sign({
        id:user._id,
        role:user.role
    },process.env.JWT_SECRET,{
        expiresIn:"7d"
    }
  );
};

const cookieOptions = {
    httpOnly : true,
    secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",

    maxAge : 7 * 24 * 60 * 60 * 1000,
};
async function registerUser(req,res){


   
 try{
     
    const {username,email,password,role="user"} = req.body;


    if(!username || !email || !password){
        return res.status(400).json({
            message:"All fields are required"
        })
    }

    const isUserAlreadyExists = await userModel.findOne({
        $or : [
            {username},
            {email}
        ]
    })

    if(isUserAlreadyExists){
        return res.status(409).json({
            success:false,
            message:"User Already exist"
        });
    }

    
  
    const user = await userModel.create({
        username,
        email,
        password,
        role,
    });

    const token = generateToken(user);

    res.cookie("token",token,cookieOptions);

   /* await sendEmail(
        user.email,
        "Welcome to Ecommerce App ",
        `
        <h2>Hello ${user.username}</h2>
        <p>Thank you for joining ECommerece App.</p>`
    )*/

    

    return res.status(200).json({
        success:true,
        message:"User Registered Successfully",
        user:{
            id:user._id,
            username:user.username,
            email:user.email,
            role:user.role,

        },
    });
 
}catch(err){
       console.error("Registered Error : ",err);
       return res.status(500).json({
        success:false,
        message:"Internal Server error"
    });

 }
}


async function loginUser(req,res){

  try{
      
    const {email,password} = req.body;
    
    if(!email || !password){
       return res.status(400).json({
            success : false,
            message:"Enter  all Fields "
        });
    }

    const user = await userModel.findOne({ email });
    
    if(!user){
        return res.status(401).json({
            success:false,
            message:"Wrong Email or Password"
        });
    }

    const ValidPassword = await user.comparePassword(password);

    if(!ValidPassword){
        return res.status(401).json(
            {   success:false,
                message:"Invalid Email or Password"
            });
    }

    const token = generateToken(user);

    res.cookie("token",token,cookieOptions);
          

   
     return res.status(200).json({
            success:true,
            message:"Login Successfully !Welcome",
            user :{
                id : user._id,
                username : user.username,
                email : user.email,
                role : user.role
            }

        });
    }catch(err){
        console.log("Login error : ", err);

        return res.status(500).json({
            success:false,
            message:"Internal Server Error",
        });
    }
}


async function logOutUser(req,res){

    try{
    res.clearCookie("token",{
        httpOnly:true,
        secure:process.env.NODE_ENV === "production",
        sameSite : "strict",
    });

    return res.status(200).json({
        success : true,
        message:"User Logger out Successfully"
    });
}catch(err){

    console.log("Logout Error : ",err);
    return res.status(500).json({
        success:false,
        massage:"Internal Server Error",
    });
}
}

async function profileUpdateAdmin(req,res) {
    try{
        const id = req.user.id
        const {username,email} = req.body;
          if (!username?.trim() || !email?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Username and Email are required"
            });
        }

        const user = await userModel.findById(id)
        if(!user){
            return res.status(404).json({
                success:false,
                message:"User Not Found"
            })
        }
        const DuplicateEmail = await userModel.findOne({
            email,
            _id : {$ne : id}
        })

        if(DuplicateEmail){
            return res.status(409).json({
                success:false,
                message:"Email Already Exist "
            })
        }
        const updatedUser = await userModel.findByIdAndUpdate(
            id,
            {
            username,
            email
            },
            {
            new : true
            }
        )
        return res.status(200).json({
            success:true,
            message:"Updated Successfully",
            user:updatedUser
        })




    }catch(err){
        res.status(500).json({
            success:false,
            message:err.message
        })
    }
    
}

async function changePassword(req,res) {
    try{
        const id = req.user.id
        const {currentPassword, newPassword} = req.body

        if(!currentPassword || !newPassword){
            return res.status(400).json({
                success:false,
                message:"All fields are required"
            })
        }

        const user = await userModel.findById(id)

        if(!user){
            return res.status(404).json({
                success:false,
                message:"User Not Found"
            })
        }

        const isMatch = await  bcrypt.compare(
            currentPassword,
            user.password
        )
        if(!isMatch){
            return res.status(400).json({
                success:false,
                message:"Current password is Incorrect "
            })
        }

        const hashedPassword = await  bcrypt.hash(newPassword,10)

        user.password = hashedPassword;
        await user.save()

        return res.status(200).json({
            success:true,
            message:"Password Chnage Successfully"
        })
    }catch(err){
        res.status(500).json({
            success:false,
            message:err.message
        })
    }
}


export
 {registerUser,
     loginUser,
     logOutUser,
    profileUpdateAdmin,
changePassword};
