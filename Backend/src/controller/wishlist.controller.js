import ProductModel from "../model/product.model.js";
import wishlistModel from "../model/wishlist.model.js";



async function addWishlist(req, res) {
    try {
        const user = req.user.id;
        const { productId } = req.params;

        console.log(req.params);
console.log(productId);
        // Product exists?
        const product = await ProductModel.findById(productId);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        let wishlist = await wishlistModel.findOne({ user });

        // First wishlist of user
        if (!wishlist) {
            wishlist = await wishlistModel.create({
                user,
                products: [productId]
            });

            return res.status(201).json({
                success: true,
                message: "Product added to wishlist",
                wishlist
            });
        }

        // Already exists?
        const existingProduct = wishlist.products.some(
            item => item.toString() === productId.toString()
        );

        if (existingProduct) {
            return res.status(400).json({
                success: false,
                message: "Product already exists in wishlist"
            });
        }

        // Add product
        wishlist.products.push(productId);
        await wishlist.save();

        return res.status(200).json({
            success: true,
            message: "Product added to wishlist",
            wishlist
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}



async function getWishlist(req,res) {
    
    try{
              const user = req.user.id
              const wishlist = await wishlistModel.findOne({user}).populate("products","title description category price stock image averageRatings")
              if(!wishlist){
    return res.status(404).json({
        success:false,
        wishlist :{ 
            product:[]

        }
    });
}
              return res.status(200).json({
                success:true,
                message:"Wish List  :",
                wishlist
              })
    }catch(error){
        res.status(500).json({
            success:true,
            message:error.message
        })
    }
}

async function deleteFromWishlist(req,res) {
     
    try{
           const user = req.user.id
           const {productId} = req.params
           const wishlist = await wishlistModel.findOne({user})
           if(!wishlist){
            return res.status(404).json({
                success:false,
                message:"Not Found wishlist"
            })
           }
           const existingProduct = wishlist.products.find(
    item => item.toString() === productId.toString()
);

if(!existingProduct){
    return res.status(404).json({
        success:false,
        message:"Product not found in wishlist"
    });
}
wishlist.products = wishlist.products.filter(
            item => item.toString() !== productId.toString()
           )
           await wishlist.save()
           return res.status(200).json({
            success:true,
            message:"Removed Successfully"
           })
    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}
async function clearWishlist(req,res){
    try{
        const user = req.user.id;

        const wishlist = await wishlistModel.findOne({ user });

        if(!wishlist){
            return res.status(404).json({
                success:false,
                message:"Wishlist not found"
            });
        }

        wishlist.products = [];

        await wishlist.save();

        return res.status(200).json({
            success:true,
            message:"Wishlist cleared"
        });

    }catch(error){
        return res.status(500).json({
            success:false,
            message:error.message
        });
    }
} 

export {
    getWishlist,
    deleteFromWishlist,
    clearWishlist,
    addWishlist,
}