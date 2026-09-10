import API from "../api/axios";
export const forgotPassword = (email)=>{
    return API.post("/password/forgot-password",{email})
}
export const resetPassword = (token,password)=>{
    return API.post(`/password/reset-password/${token}`,{password})
}