import { createContext, useContext, useEffect, useState } from "react"
import * as OrderService from "../services/order.service"
import { AuthContext } from "./AuthContext"
import { useNavigate } from "react-router"
import { CartContext } from "./CartContext"
import { toast } from "react-toastify"

export const OrderContext = createContext()
function OrderProvider({children}){
   
    const {user} = useContext(AuthContext)
    const {fetchCart} = useContext(CartContext)
    const [orders,setOrders] = useState([])
    const [currentOrder,setCurrentOrder] = useState(null)
    const [loading,setLoading]= useState(false)
 
     const navigate = useNavigate()

    const fetchOrders = async()=>{
        try{
            setLoading(true)
            const res = await OrderService.ordersDetail()
            const sorted = [...(res.data.order || [])].sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt));
            setOrders(sorted);

        }catch(err){
            if(err.response?.status !==401){
                console.log(err.response?.data)
            }
        }finally{
            setLoading(false)
        }
    }
    useEffect(()=>{
        if(user){
            fetchOrders()
        }
    },[user])
       
    const fetchOrderById = async(orderId)=>{
        try{
            setLoading(true)
            const res =  await OrderService.orderDetailById(orderId)
            setCurrentOrder(res.data.order)

        }catch(err){
            toast.error(err.response?.data?.message || "Failed to fetch order details");
        }finally{
            setLoading(false)
        }
    }
        
    const placeNewOrder = async(data)=>{
        try{
            setLoading(true)
             await OrderService.placeOrder(data)
            toast.success("Order placed successfully! 🎉");
            await fetchOrders()
            await fetchCart()
            navigate("/orders")

        }catch(err){
            toast.error(err.response?.data?.message || "Failed to place order");
            throw err;
        }finally{
            setLoading(false)
        }
    }
        
    const cancelOrder = async(orderId)=>{
        try{
            setLoading(true)
             await OrderService.cancelOrder(orderId)
            toast.success("Order cancelled successfully");
            await fetchOrders()

        }catch(err){
            toast.error(err.response?.data?.message || "Failed to cancel order");
            throw err;
        }finally{
            setLoading(false)
        }
    }

    return (
        <OrderContext.Provider
        value={{
            orders,
            loading,
            fetchOrders,
            fetchOrderById,
            cancelOrder,
            placeNewOrder,
            currentOrder
        }}>
            {children}
        </OrderContext.Provider>
    )
}

export default OrderProvider