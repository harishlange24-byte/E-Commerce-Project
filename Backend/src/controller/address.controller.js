
import AddressModel from "../model/address.model.js";

async function createAddress(req,res){

   try{
    const user = req.user.id;

    console.log(user);

    const {fullName,phone,addressLine1,addressLine2,city,state,pincode,country} = req.body;

    const userAddress = await AddressModel.create({
       
        
        user,
        fullName,
        phone,
        addressLine1,
        addressLine2,
        city,
        state,
        pincode,
        country

    })
    return res.status(201).json({
        success:true,
        message:"Address Save Successfully",
        
        address:userAddress
    })
}catch(error){
    res.status(500).json({
        success:false,
        message:error.message
    })
}
}


async function getAddress(req,res) {
    
   try{

    const user = req.user.id;

    const addresses = await AddressModel.find({user});
    console.log(await AddressModel.find());
   

    if(addresses.length === 0){
        return res.status(404).json({
            success:false,
            message:"Address Not Found",
        })
    }

    return res.status(200).json({

        success:true,
        message:"Address is :",
         addresses
    })
}catch(error){
    res.status(500).json({
    success:false,
    message:error.message
    })
}
}

async function updateAddress(req,res){

     console.log("UPDATE ROUTE HIT");
    console.log(req.params.id);

    try{
    const user = req.user.id;
    const address = await AddressModel.findById(req.params.id);
    if(!address){
        return res.status(404).json({
            success:false,
            message:"Not Found"
        });
    }

    if(address.user.toString() !== user.toString()){
        return res.status(403).json({
            success:false,
            message:"wrong user id for changing address"
        })
    }
    const updatedAddress = await AddressModel.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new : true}
    )

    return res.status(200).json({
        success:true,
        message:"Updated Successfully",
        updatedAddress
    })
}catch(error){
    return res.status(500).json({
        success:false,
        message:error.message
    })
}
}

async function deleteAddress(req,res){

    try{
    const user = req.user.id;
    const address = await AddressModel.findById(req.params.id);
    if(!address){
         return res.status(404).json({
        success:false,
        message:"Address Not Found"
    });
    }

    if(address.user.toString() !== user.toString()){
        return res.status(403).json({
            success:false,
            message:"wrong user id for deleting address"
        })
    }
    const deletedAddress = await AddressModel.findByIdAndDelete(
        req.params.id,
        
    )

    return res.status(200).json({
        success:true,
        message:"deleted Successfully",
        deletedAddress
    })
}catch(error){
    return res.status(500).json({
        success:false,
        message:error.message
    })
}
}


export{
    createAddress,
    getAddress,
    updateAddress,
    deleteAddress,
}
