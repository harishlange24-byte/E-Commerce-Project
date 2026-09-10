import AddressModel from "../model/address.model.js";
import CartModel from "../model/cart.model.js";
import CouponModel from "../model/coupon.model.js";
import OrderModel from "../model/order.model.js";
import userModel from "../model/user.model.js";
import sendEmail from "../utils/sendEmail.js";

async function placeOrder(req,res){

   try{ 
    const user = req.user.id;
    console.log(user);

    const cart = await CartModel
    .findOne({user})
    .populate("items.product")

    if(!cart){
        return res.status(404).json({
            success:false,
            message:"Cart Not Found"
        })
    }
    if(cart.items.length === 0){
        return res.status(400).json({
            success:false,
            message : "Cart is Empty"
        })
    }
      const {addressId,paymentMethod} = req.body;
    const address = await AddressModel.findById(addressId);
    if(!address){
        return res.status(404).json({
            success:false,
            message:"Address not found"
        })

    }
    console.log(address);
console.log(address.user);
console.log(user);
    if(address.user.toString() !== user.toString()){
        return res.status(403).json({
            success:false,
            message:" user error "
        })
    }
    for(const item of cart.items){
        if(item.quantity > item.product.stock){
            return res.status(400).json({
                success:false,
                message: `${item.product.title} stock limit reached`
            })
        }
    }

    const totalPrice = cart.items.reduce(
        (total,item) => total+(item.product.price * item.quantity),
        0
    )
    const totalAmount = totalPrice - (cart.discount || 0);

     const order = await OrderModel.create({
        user,
        items:cart.items.map(
            item=>({
                product : item.product.id,
                quantity : item.quantity,
                price:item.product.price,
            })
        ),
        totalAmount,
        shippingAddress: address._id,
        paymentMethod : paymentMethod,
        orderStatus: "PLACED",

     })

     if(cart.coupon){
        const coupon = await CouponModel.findById(cart.coupon)

     

     if(coupon
        && !coupon.usedBy.some(
            id => id.toString() === user.toString()
        )
     ){
        coupon.usedCount += 1
        coupon.usedBy.push(user)
        await coupon.save()
     }
    }

     for(const item of cart.items){
        item.product.stock -= item.quantity
        await item.product.save()
     }

     cart.items = [];
     cart.coupon = null;
     cart.discount = 0
     await cart.save();

    /* const currentUser = await userModel.findById(user)

     await sendEmail(
        currentUser.email,
        "Order Placed Successfully",
        `
        <h2>Order Confirmed </h2>
        <p>Order ID : ${order._id}</p>
        <p>Total Amount : ₹${order.totalAmount}</p> `
     )*/
     return res.status(201).json({
        success:true,
        message:"Order placed successfully",
        order
        
     })
    

}catch(error){
     console.log(error);
    
    res.status(500).json({
        success:false,
        message:error.message
    })
}
}
async function getOrderDetails(req,res){
    try{

        const user = req.user.id;
        console.log(user)

        const order = await OrderModel.find({user}).populate("items.product","title image price category").populate("shippingAddress")
        
        if(order.length === 0){
            return res.status(404).json({
                success:false,
                message:"Cannot find any order detail"
            })
        }

       
        return res.status(200).json({
            success:true,
            message:"Order Details",
            count : order.length,
            order
        })
        



    }catch(error){
        res.status(500).json({
        success:false,
        message:error.message
        })
    }
}
async function getOrderDetailsById(req,res) {
    
    try{
              const user = req.user.id;
              const order = await OrderModel.findById(req.params.id).populate("items.product","title image price category").populate("shippingAddress")
              if(!order){
                return res.status(404).json({
                    success:false,
                    message:"Order not found"
                })
              }
              if(order.user.toString() !== user.toString()){
                return res.status(403).json({
                    success:false,
                    message:"Wrong id"
                })
              }
              return res.status(200).json({
                success:true,
                message:"Order Details",
                order
              })
    }catch(error){
        res.status(500).json({
        success:false,
        message:error.message
        })
    }
}


async function getAllOrdersByAdmin(req, res) {
    try {

        const { search = "", status = "" } = req.query;

        const filter = {};

        if (status) {
            filter.orderStatus = status;
        }

        const orders = await OrderModel.find(filter)
            .populate("user", "username email")
            .populate("items.product", "title image price category")
            .populate("shippingAddress")
        let filteredOrders = orders;

        if (search.trim()) {

            const keyword = search.toLowerCase();

            filteredOrders = orders.filter(order => {

                return (

                    order.user?.username?.toLowerCase().includes(keyword) ||

                    order.user?.email?.toLowerCase().includes(keyword) ||

                    order._id.toString().slice(-6).toLowerCase().includes(keyword)

                );

            });

        }

        return res.status(200).json({
            success: true,
            Orders: filteredOrders,
            count: filteredOrders.length
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }
}

async function updateOrderStatus(req,res){
    try{
            const {orderStatus} = req.body;
         const order = await OrderModel.findById(req.params.id).populate("user")

         if(!order){
            return res.status(404).json({
                success:false,
                message:"Order not found"
            })
         }
        const  transitions = {
            PLACED:[
            "PROCESSING",
             "CANCELLED"
            ],
            PROCESSING : [
                 "SHIPPED",
                  "CANCELLED"
            ],
            SHIPPED:[
                 "DELIVERED"
            ],
            DELIVERED:[],
            CANCELLED:[]

           
        };
         if(!transitions[order.orderStatus].includes(orderStatus)){
            return res.status(400).json({
                success:false,
                message: `Cannot change order from ${order.orderStatus} to ${orderStatus}`
            })
        }
        if(order.orderStatus === "DELIVERED"){
            return res.status(400).json({
                success:false,
                message:"delivered status cannot be modified"
            })
        }
        if(order.orderStatus === "CANCELLED"){
            return res.status(400).json({
                success:false,
                message:"Cancelled status cannot be modified"
            })
        }
            order.orderStatus  = orderStatus;
             await order.save()
            
          
            return res.status(200).json({
            success:true,
            message:"Order Status Updated Successfully",
            order
    })

}catch(error){
        res.status(500).json({
        success:false,
        message:error.message
        })
    }
}
async function cancelOrder(req,res){
    try{
              const user = req.user.id;
             
        const order  = await OrderModel.findById(req.params.id).populate("items.product")
        if(!order){
            return res.status(404).json({
                success:false,
                message:"order not found"
            })
        }
        if(order.user.toString() !== user.toString()){
            return res.status(403).json({
                success:false,
                message:"unathorised access"
            })
        }
        if(order.orderStatus === "SHIPPED" || order.orderStatus === "DELIVERED" || order.orderStatus === "CANCELLED"){
            return res.status(400).json({
                success:false,
                message:"Cannot Cancel your "
            })
        }

        const updateStatus = await OrderModel.findByIdAndUpdate(
            req.params.id,
            {orderStatus:"CANCELLED"},
            {new : true}
        )


    for(const item of order.items){
        item.product.stock += item.quantity
        await item.product.save();
    }

    return res.status(200).json({
        success:true,
        message:"Order Cancelled",
       order : updateStatus
    })
        
        

    }catch(error){
        res.status(500).json({
        success:false,
        message:error.message
    })
    }
}

async function getOrderDetailsByAdminThroughId(req,res) {
    try{
        const {id} = req.params;
        const order = await OrderModel.findById(id).populate("user","username email").populate("items.product","title image price category").populate("shippingAddress")
        if(!order){
            return res.status(404).json({
                success:false,
                message:"Not Found"
            })
        }
        return res.status(200).json({
            success:true,
            message:"Order is ",
            order
        })
    }catch(err){
        res.status(500).json({
            success:false,
            message:err.message
        })
    }
    
}

export{
    placeOrder,
    getAllOrdersByAdmin,
    getOrderDetails,
    getOrderDetailsById,
    updateOrderStatus,
    cancelOrder,
    getOrderDetailsByAdminThroughId
}