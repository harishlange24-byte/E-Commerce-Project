import mongoose from "mongoose";
import ProductModel from "../model/product.model";

async function giveReview(req,res) {
    
    try{
           const productId = req.params.id;
           
           const product = ProductModel.findById(productId);
           if(!product){
            return res.status(404).json({
                success:false,
                message:"Product Not Found"
            })
           }
 

    }catch(error){
        res.status(500).json({
        success:false,
        message:error.message
    })
 }
}