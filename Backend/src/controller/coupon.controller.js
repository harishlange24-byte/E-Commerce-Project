import CouponModel from "../model/coupon.model.js";
import cartModel from "../model/cart.model.js";


async function createCoupon(req,res){
       try{
              
        const {title,code,description,discountType,discountValue,minimumOrderAmount,maximumDiscount,usageLimit,usedCount,startingDate,expiryDate,usedBy} = req.body;

        const existingCoupon  = await CouponModel.findOne({code})

        if(existingCoupon){
            return res.status(400).json({
                success:false,
                message:"Coupon Already exist"
            })
        }

        if(new Date(startingDate) >= new Date(expiryDate)){
            return res.status(400).json({
                success:false,
                message:"Starting Date can't be greater than expiry date"
            })
        }

        if(discountType === "PERCENTAGE" && discountValue > 100){
            return res.status(400).json({
                success:false,
                message:"percentage cannot exceed 100"
            })
        }

        const coupon = await CouponModel.create({
            title,
            code,
            description,
            discountType,
            discountValue,
            minimumOrderAmount,
            maximumDiscount,
            usageLimit,
            usedCount,
            startingDate,
            expiryDate,
            usedBy
        })
       
        return res.status(200).json({
            success:true,
            message:"Coupon create successfully",
            coupon
        })
       }catch(error){
            res.status(500).json({
                success:false,
                message:error.message
            })
       }
}

async function  getAllCoupons(req,res) {

    try{
         
        const coupons = await CouponModel.find().sort({createdAt : -1})

        return res.status(200).json({
            success:true,
            message:"ALL Coupons ",
            coupons
        })
        

    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
    
}
async function updateCoupons(req,res) {
    try{
          const {id}= req.params;
          
          const coupon = await CouponModel.findById(id)
          
          if(!coupon){
            return res.status(404).json({
                success:false,
                message:"Not Found Coupon"
            })
          }
          
         const updatedCoupon =  await CouponModel.findByIdAndUpdate(
            id,
            req.body,
            {new :true }
          )

          return res.status(200).json({
            success:true,
            message:"Coupon Updated Successfully",
            updatedCoupon
          })
    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

async function applyCoupon(req,res){
     console.log("Apply Coupon Hit");
    console.log(req.body);
    try{
          const Newuser = req.user.id
          const {code} = req.body;
          console.log(code)

          const cart = await cartModel.findOne({user : Newuser}).populate("items.product")
          if(!cart){
            return res.status(404).json({
                success:false,
                message:"Cart Not Found"
            })
          }

          if(cart.coupon){
            return res.status(400).json({
                success:false,
                message:"A Coupon is Already applied. Remove it first"
            })
          }
          const totalPrice = cart.items.reduce(
            (total,item) => total+(item.product.price * item.quantity),0
          )

        

          const coupon = await CouponModel.findOne({
           code 
          })
          if(!coupon){
            return res.status(404).json({
                success:false,
                message:"Coupon Not Found"
            })
          }
          if(!coupon.isActive){
            return res.status(400).json({
                success:false,
                message:"Not Active coupon"
            })
          }
         
            if(new Date() > coupon.expiryDate){
                return res.status(400).json({
                    success:false,
                    message:"Coupon expired"
                })
            }

            if(coupon.usedCount >= coupon.usageLimit){
                return res.status(400).json({
                    success:false,
                    message:"Usage Limit Reached"
                })
            }
             
            if(totalPrice < coupon.minimumOrderAmount){
                return res.status(400).json({
                    success:false,
                    message:`Order should satisfy minimum Order Amount ${coupon.minimumOrderAmount}`
                })
            }
            const totalAmount = totalPrice - (cart.discount || 0)

           if(coupon.usedBy.some(id=> id.toString() === Newuser.toString())){
            return res.status(400).json({success:false,message:"You Already used this coupon"})
           }

        
          let discount = 0
          if(coupon.discountType === "PERCENTAGE"){
          discount = (  totalPrice * coupon.discountValue)/100;
          

         if(coupon.maximumDiscount){
            discount = Math.min(discount,coupon.maximumDiscount)
         }
        }else{
            discount = coupon.discountValue
        }

        const finalAmount = totalPrice - discount;
         cart.coupon = coupon._id
        cart.discount = discount

       
        
        
        await cart.save()

       

       

          return res.status(200).json({
            success:true,
            message:"Coupon Applied Successfully",
            coupon : coupon.code,
            totalPrice,
            discount,
            finalAmount
            
          })
    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

async function removeCoupon(req,res){
  try{
    const user = req.user.id;

    const cart = await cartModel.findOne({ user });

    if(!cart){
      return res.status(404).json({
        success:false,
        message:"Cart not found"
      });
    }

    cart.coupon = null;
    cart.discount = 0;

    await cart.save();

    return res.status(200).json({
      success:true,
      message:"Coupon removed successfully",
      cart
    });

  }catch(error){
    return res.status(500).json({
      success:false,
      message:error.message
    });
  }
}
async function deleteCoupon(req,res) {
     try{
        const {id} = req.params;
        const coupon = await CouponModel.findById(id)
        if(!coupon){
            return res.status(404).json({
                success:false,
                message:"Coupon Not Found"
            })
        }
       await CouponModel.findByIdAndDelete(id)
        return res.status(200).json({
            success:true,
            message:"Coupon Deleted Successfully",
          
        })
     }catch(err){
        res.status(500).json({
            success:false,
            message:err.message
        })
     }
}

async function getCouponById(req,res){
    try{
        const {id} = req.params;
        const coupon = await CouponModel.findById(id)
        if(!coupon){
            return res.status(404).json({
                success:false,
                message:"Coupon Not Found"
            })
        }
        return res.status(200).json({
            success:true,
            message:"Coupon Detail",
            coupon
        })
    }catch(err){
        res.status(500).json({
            success:false,
            message:err.message
        })
    }
}


async function SearchCoupons(req,res){
try{
    const {search = "" ,type} =  req.query;;

    const filter = {
        isActive:true,
        $or :[

            {
                title:{
                    $regex:search,
                    $options : "i"
                }
            },
            {
                description :{
                     $regex : search,
                $options : "i"
                } 
            },
                 {
                    code:{
                        $regex : search,
                        $options : "i"
                    }
                 }
        ],

        
    }
    if(type){
            filter.discountType = type;
        }
       


        const coupons = await CouponModel.find(filter)
        if(coupons.length === 0){
            return res.status(404).json({
                success:false,
                message:"Coupon Not Found"
            })
        }

        return res.status(200).json({
            success:true,
            message: "Coupons are ",
            totalCoupon  : coupons.length,
            coupons
        })
}catch(err){
    res.status(500).json({
        success:false,
        message:err.message
    })
}
}

export {
    createCoupon,
    getAllCoupons,
    updateCoupons,
    applyCoupon,
    removeCoupon,
    deleteCoupon,
    getCouponById,
    SearchCoupons
    
}