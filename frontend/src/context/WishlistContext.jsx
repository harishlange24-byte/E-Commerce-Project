import { createContext, useContext, useEffect, useState } from "react"
import * as WishlistService from "../services/wishlist.service"
import { AuthContext } from "./AuthContext"
import { toast } from "react-toastify"
export const WishlistContext = createContext()
function WishlistProvider({children}){
    const {user} = useContext(AuthContext)
    const[wishlist,setWishlist] = useState(null)
    const[loading,setLoading] = useState(false)
const getWishlist = async () =>{
    try{
        setLoading(true)
        const res = await WishlistService.fetchWishlist()
        setWishlist(res.data.wishlist)
    }catch(err){
        console.log(err)
        setWishlist({ products: [] })
    }finally{
        setLoading(false)
    }
}
useEffect(()=>{
    if(user){
        getWishlist()
    }else{
        setWishlist(null)
    }
},[user])
const addWishlist = async(productId)=>{

    try{
        setLoading(true)
        await WishlistService.addToWishlist(productId)
        await getWishlist()
        toast.success("Added to wishlist!")
    }catch(err){
        toast.error(err.response?.data?.message || "Failed to add to wishlist");
    }finally{
        setLoading(false)
    }
}
const removeFromWishlist = async(productId)=>{
    try{
        setLoading(true)
        await WishlistService.deleteFromWishlist(productId)
        await getWishlist()
        toast.success("Removed from wishlist")
    }catch(err){
        toast.error(err.response?.data?.message || "Failed to remove from wishlist");
    }finally{
        setLoading(false)
    }
}
const clearWishlist = async()=>{
    try{
        setLoading(true)
        await WishlistService.clearWishlist()
        await getWishlist()
        toast.success("Wishlist cleared")
    }catch(err){
        toast.error(err.response?.data?.message || "Failed to clear wishlist");
    }finally{
        setLoading(false)
    }
}
return (
<WishlistContext.Provider
value={{
    wishlist,
    loading,
    getWishlist,
    addWishlist,
    removeFromWishlist,
    clearWishlist
}}>
    {children}
</WishlistContext.Provider>
)
}

export default WishlistProvider
