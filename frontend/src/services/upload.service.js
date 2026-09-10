import API from "../api/axios"
export const uploadImage = (formData)=>{
    return API.post("/upload/image",formData)
}