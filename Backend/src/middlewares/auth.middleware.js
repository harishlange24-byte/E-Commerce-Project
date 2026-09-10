import jwt from "jsonwebtoken";

async function authAdmin(req,res,next){
    
try{
    const token = req.cookies.token;

   if(!token){
    return res.status(401).json({
        success : false,
        message:"Unauthorized"
    });
   }

   const decoded = jwt.verify(token,process.env.JWT_SECRET);

   if(decoded.role !== "admin"){
    return res.status(403).json({
        success:false,
        message:"Unauthorized Access"
    });
   }
   req.user = decoded;
   next();
}catch(err){
    console.log(err);

    return res.status(401).json({
        success: false,
        message: "Invalid Token"
    });
    
 }
}

 async function authUser(req,res,next){
   try{
    const token = req.cookies.token;

    if(!token){
   return res.status(401).json({
      success:false,
      message:"Unauthorized"
   });
}

    const decoded = jwt.verify(token,process.env.JWT_SECRET);
    if(decoded.role !== 'user'){
        return res.status(403).json({
            message:"Unauthorized Access"
        })
    }
    req.user = decoded;
    next();


 }catch(err){
     console.log(err);

    return res.status(401).json({
        success: false,
        message: "Invalid Token"
    });
 }
}
async function protect(req,res,next) {
    try{
      
        const token = req.cookies.token;
        if(!token){
            return res.status(401).json({
                success:false,
                message:"Unauthorized"
            })
        }
        const decoded = jwt.verify(token,process.env.JWT_SECRET)
        req.user =decoded;
        next();
    }catch(err){
        res.status(401).json({
            success:false,
            message:"Invalid Token"
        })
    }
}


export {
    authAdmin,
    authUser,
    protect
};