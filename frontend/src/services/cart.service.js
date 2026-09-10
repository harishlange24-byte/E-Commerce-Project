import API from "../api/axios";

export const addToCart = (product) =>{
    return API.post("/cart/add",{product})
}

export const getCart = ()=>{
    return API.get("/cart/get")
}


export const removeFromCart = (product)=>{
    return API.patch("/cart/remove",{product})
}

export const deleteFromCart = (product)=>{
    return API.delete("/cart/delete",{data:{product}})
}

export const clearCart = () =>{
    return API.delete("/cart/clear")
}