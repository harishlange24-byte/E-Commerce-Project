import API from "../api/axios"
export const addToWishlist = (productId)=>{
    return API.post(`/wishlist/${productId}`)
}
export const fetchWishlist = () =>{
    return API.get("/wishlist/get")
}
export const deleteFromWishlist = (productId) =>{
    return API.delete(`/wishlist/delete/${productId}`)
}
export const clearWishlist = () =>{
    return API.delete("/wishlist/clear")
}