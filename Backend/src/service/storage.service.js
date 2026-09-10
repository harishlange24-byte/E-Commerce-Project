import ImageKit from "imagekit";
import dotenv from "dotenv"
dotenv.config({path:".env"})

const imagekit = new ImageKit({
    
    publicKey:process.env.publicKey,
    privateKey:process.env.privateKey,
    urlEndpoint:process.env.urlEndpoint,
});


export const uploadFile = async (file) =>{
    const result = await imagekit.upload({
        file:file.buffer,
        fileName:  `${Date.now()}-${file.originalname}`,
    });

    return result;
};

export const deleteFile = async (file)=>{
    return await imagekit.deleteFile(file);
}

export default uploadFile;
