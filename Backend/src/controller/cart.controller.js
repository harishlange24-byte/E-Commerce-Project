
import CartModel from "../model/cart.model.js";
import ProductModel from "../model/product.model.js"

async function addCart(req,res) {
    const user = req.user.id;
    
    const {product} = req.body;

    const foundProduct = await ProductModel.findById(product);

    
    
    if(!foundProduct){
        return res.status(404).json({
            success:false,
            message:"Product Not Found"
        })
    }

    

    const cart = await CartModel.findOne({user});
    if(!cart){

       const newCart =  await CartModel.create({
            user,
            items:[
            {
                product,
               
                
            }
        ]
        })
        return res.status(201).json({
            message:"Ho gya ghus gya ",
            newCart

        })
    }else{
        const existingItem =  cart.items.find(item => item.product.toString() === product.toString())
        if(existingItem){
            if(existingItem.quantity >= foundProduct.stock){
                return res.status(400).json({
                    success:false,
                    message:"Stock Limit reached"
                })
            }else{
            existingItem.quantity += 1;
            
          
        }}else{
            cart.items.push({
                product,
                
            })
        }
        
        await cart.save();
        return res.status(200).json({
            success:true,
            message:"Added to Cart",
            cart
        })

            
            
       
        }
    }

async function getCart(req,res){
    const user = req.user.id;

    const cart  = await CartModel.findOne({user}).populate("items.product","title description price image stock")
     
     if(!cart ){
        return res.status(404).json({
            success:false,
            message:"Cart Not Found",
            cart
        });
     }else{

        const totalPrice = cart.items.reduce(
            (total,item)=>
                total + (item.product.price * item.quantity),
            0
        )
        const finalAmount = totalPrice  - (cart.discount || 0)

       return res.status(200).json({
         success:true,
        message:"Cart Found ",
        cart,
        totalPrice,
        discount : cart.discount || 0,
        finalAmount
        
       });
       
     }

     
}

async function removeFromCart(req,res) {

const user = req.user.id;
const {product} = req.body;

const cart = await CartModel.findOne({user});


  if(!cart){
     return res.status(404).json({
        success:false,
        message:"Cart Not Found",
        cart
     });
  }
   
   const Item =  cart.items.find(
    item=> item.product.toString() === product.toString()
);
   
if(!Item){
    return res.status(404).json({
        success:false,
        message:"Item not found"
    })
}

  if(Item.quantity > 1){

    Item.quantity -= 1;
  }else{
           cart.items = cart.items.filter(
            item => item.product.toString()  !== product.toString()
           );
    }
     
    
    await cart.save();


    return res.status(200).json({
        success:true,
        message:"Cart Updated",
        cart
     });
    
    
   
}


async function deleteFromCart(req,res) {

    const user = req.user.id;

    const {product} = req.body;

    const cart  = await CartModel.findOne({user});

    if(!cart){
        return res.status(404).json({
            success:false,
            message:"Cart Not Found"
        })
    }
    const Item = cart.items.find(item => item.product.toString() === product.toString());

    if(!Item){
        return res.status(404).json({
            success:false,
            message:"Item not Found"

        })
    }

    cart.items = cart.items.filter(
        item=>item.product.toString() !== product.toString()
    );

    await cart.save();
    return res.status(200).json({
        success:true,
        message:"Cart Updates",
        cart
    })
    
}

async function clearCart(req,res) {

    const user = req.user.id;

    const cart = await CartModel.findOne({user});

    if(!cart){
        return res.status(404).json({
            success:false,
            message:"Cart Not Found",
        });
    }

    cart.items = [];
    await cart.save();
    return res.status(200).json({
        success:true,
        message:"Cart Cleared",
        cart
    })
    
}


async function totalItems(req,res){

    try{
        const user = req.user.id;
        const cart = await CartModel.findOne({user});

        if(!cart){
            return res.status(404).json({
                success:false,
                message:"Cart Not Found",
                
            });
        }
        const TotalItems = cart.items.reduce(
            (total,item) => total + item.quantity,
            0
        );
        return res.status(200).json({
            success:true,
            message:"Total Items : ",
            TotalItems
        });
    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

async function totalCartPrice(req,res) {
    
    try{
        const user = req.user.id;

        const cart = await CartModel
        .findOne({user})
        .populate("items.product", "title price image")

        if(!cart){
            return res.status(404).json({
                success:false,
                message:"Cart Not Found"
            });
        }

        const totalPrice = cart.items.reduce(
            (total,item) => total + (item.product.price * item.quantity),
            0
        )

        const finalAmount = totalPrice - (cart.discount || 0);
        return res.status(200).json({
            success:true,
            message:"Total Price is",
            cart,
            totalPrice,
            discount : cart.discount || 0,
            finalAmount
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}
    

       
    
  

  export {
    addCart,
    getCart,
    removeFromCart,
    deleteFromCart,
    clearCart,
    totalItems,
    totalCartPrice,

  }