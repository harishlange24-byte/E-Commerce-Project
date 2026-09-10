import { uploadFile } from "../service/storage.service.js";

export const uploadImage = async (req,res) =>{

    try{
        if(!req.file){
            return res.status(400).json({
                success:false,
                message:"Image is required",
            });
        }

        const result = await uploadFile(req.file);
        res.status(200).json({
            success:true,
            url:result.url,
            fileId:result.fileId,
        });
    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message,
        });
    }
}

export default uploadImage;