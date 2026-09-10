
import ProductModel from "../model/product.model.js";
import { deleteFile } from "../service/storage.service.js";

async function CreateProduct(req,res) {
    try{
        const createProduct = await ProductModel.create(req.body);

       return res.status(200).json({
            success:true,
            message:"Product Created Successfully",
           createProduct :{
                id : createProduct._id,
                title:createProduct.title,
                description:createProduct.description,
                stock:createProduct.stock,
                price:createProduct.price,
                category:createProduct.category,
                image:createProduct.image
                
            }

        });
    }catch(error){
        

        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

async function getAllProducts(req,res) {
try{
    const products = await ProductModel.find().sort({
        createdAt:-1
    });
    res.status(200).json({
        success:true,
        message:"All Products are :",
       count: products.length,
            products
    })
}catch(error){
       res.status(500).json({
        message:error.message
       })
 }
}

async function getProductById(req,res){
    try{
        const product = await ProductModel.findById(req.params.id).populate("reviews.user", "username email");

        res.status(200).json({
            success:true,
            message:"Product : ",
            product
        })
    }catch(error){
         res.status(500).json({
        message:error.message
       })
    }
}

async function updateProduct(req,res){
try{
    const product = await ProductModel.findByIdAndUpdate(
        req.params.id,
        req.body,{
            new:true,
            newValidators:true
        }
    );
    res.status(200).json({
        success:true,
        message:"Product has been update successfully ",
        product
    })

 }catch(error){
    res.status(500).json({
        message:error.message
    })
 }
}

async function DeleteById(req,res) {
    
    try{
        const product = await ProductModel.findById(req.params.id);
         if(!product){
             return res.status(404).json({
             success:false,
                message:"Product Not Found"
             })
         }
           
        await deleteFile(product.imageFileId);
        await ProductModel.findByIdAndDelete(req.params.id);
        res.status(200).json({
        success:true,
        message:"Product has been Deleted ",
        deletedProduct : product
    }) 


 }catch(error){
    res.status(500).json({
        message:error.message
    })
 }
}

async function searchProduct(req,res) {

   try{
    const search = req.query.search || "";

    const products = await ProductModel.find({
    $or :[
        {
            title:{
            $regex : search,
            $options : "i"
        }
    },
    {
        category:{
            $regex : search,
            $options:"i"
        }
      }
    ]
    })
    res.status(200).json({
        success:true,
        message:"Product are :",
         count : products.length,
        products
    })
 }catch(error){
    res.status(500).json({
        success:false,
       
        message:error.message
    })
 }
    
}
async function FilterProduct(req,res){

    try{
        const {category,minPrice,maxPrice,inStock,search,sort,page,limit} = req.query;

        const filter = {};
       const currentPage = Math.max(Number(page) || 1, 1);
       const perPage = Math.max(Number(limit) || 10, 1);
        const skip = (currentPage -1)*perPage;
      
        const sortOptions = {};

        if(sort === "price_asc"){
            sortOptions.price = 1
        }
    
     if(sort === "price_desc"){
            sortOptions.price = -1
        }
    
     if(sort === "newest"){
            sortOptions.createdAt = -1
        }
    

    if(sort === "oldest"){
            sortOptions.createdAt = 1
        }
    
       
        

        if(category){
            filter.category = {
               $in:category.split(",")
            }
        }
if(search){
        filter.$or = [
            {
                title:{
                    $regex : search,
                    $options:"i"
                }
            },{
                description:{
                    $regex:search,
                    $options:"i"
                }
            },{
                category:{
                    $regex:search,
                    $options:"i"
                }
            }
        ];
    }
        
        if(minPrice || maxPrice){
            filter.price = {};
        }

        if(minPrice){
            filter.price.$gte = Number(minPrice);
        }

        if(maxPrice){
            filter.price.$lte = Number(maxPrice);
        }
        if(inStock === "true"){
            filter.stock ={
                 $gt :0
            }
        }
        

        const totalProducts = await ProductModel.countDocuments(filter)
        const totalPages  = Math.ceil(totalProducts/perPage);
        const products = await ProductModel.find(filter)
                                           .sort(sortOptions)
                                           .skip(skip)
                                           .limit(perPage)
        res.status(200).json({
            success:true,
            message:"Filter products are : ",
            currentPage,
            totalProducts,
            totalPages,
            count : products.length,
            products
        })

    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}



async function giveReview(req,res) {
    
    try{
          const user = req.user.id;
           const productId = req.params.id;
           const {ratings,comments} = req.body;
           
           const product = await ProductModel.findById(productId);
           if(!product){
            return res.status(404).json({
                success:false,
                message:"Product Not Found"
            })
           }

           const existingReview = product.reviews.find(
            review => review.user.toString() === user.toString()
           )
           if(existingReview){
                 existingReview.ratings = ratings;
                 existingReview.comments = comments;
           }else{

           product.reviews.push({
            user,
            ratings,
            comments,
           })
        }
         

           const totalRating = product.reviews.reduce(
            (sum,review) => sum+review.ratings,
            0
           );
           product.numReviews = product.reviews.length;
           product.averageRatings = totalRating/product.reviews.length;
           await product.save();
         

         
         

          return res.status(200).json({
            success:true,
            message:"Review Added Successfully",
            product
          })

         
    }catch(error){
        res.status(500).json({
        success:false,
        message:error.message
    })
 }
}

async function getReview(req,res) {
    
    try{
           
        const product = await ProductModel.findById(req.params.id).populate("reviews.user", "username email");

        if(!product){
            return res.status(404).json({
                success:false,
                message:"Not Found Review"
            })
        }

        return res.status(200).json({
            success:true,
            message:"Product Review",
            avgRating: product.averageRatings,
            numReviews:product.numReviews,
            reviews:product.reviews
        })



    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

async function deleteReview(req,res) {
     try{
         
        const user = req.user.id;
        const product = await ProductModel.findById(req.params.id)
        if(!product){
            return res.status(404).json({
                success:false,
                message:"Not Found product"
            })
        }

        const existingReview = product.reviews.find(
            review => review.user.toString() === user.toString()
        )
        if(!existingReview){
          return res.status(404).json({
           success:false,
            message:"Review not found"
         });
       }
        if(existingReview){
           
            product.reviews = product.reviews.filter(
                review => review.user.toString() !== user.toString()
            )
        }

        product.numReviews = product.reviews.length;
         const totalRating = product.reviews.reduce(
            (sum,review) => sum+review.ratings,
            0
           );

        if(product.reviews.length === 0){
    product.averageRatings = 0;
}else{
    product.averageRatings =
        totalRating / product.reviews.length;
}

        await product.save();

        return res.status(200).json({
            success:true,
            message:"Ho gya nikal diye tere review",
            
        })

     }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        })
     }
}



export {
    CreateProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    DeleteById,
    searchProduct,
    FilterProduct,
    giveReview,
    getReview,
    deleteReview

};
