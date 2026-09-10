import API from "../api/axios"

export const createAddress = (data)=>{

    return API.post("/address/createAddress",data)
}

export const getAddress = ()=>{
    
    return API.get("/address/getAddress")
}

export const updateAddress = (id,data)=>{
    return API.patch(`/address/updateAddress/${id}`,data)
}

export const deleteAddress = (id)=>{
    return API.delete(`/address/deleteAddress/${id}`)
}