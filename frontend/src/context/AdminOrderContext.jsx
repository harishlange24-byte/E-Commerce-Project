import { createContext, useEffect, useState } from "react";
import * as AdminService from "../services/admin.service"
export const AdminOrderContext = createContext()
function AdminOrderProvider({children}){
    const [orders,setOrders] = useState([])
    const [loading,setLoading] = useState(false)
    
    const fetchOrders = async (params = {}) => {

    try {

        setLoading(true);

        const res = await AdminService.getOrderDetails(params);

        setOrders(res.data.Orders);

    } catch (err) {

        console.log(err.response?.data);

    } finally {

        setLoading(false);

    }

};


    const updateOrderStatus = async (id,data)=>{
                  try{
                    setLoading(true)
                    await AdminService.updateOrderStatus(id,data)
                    await fetchOrders()
                  }catch(err){
                    console.log(err.response?.data)
                  }finally{
                    setLoading(false)
                  }
    }

    const getOrderDetailByAdminThroughId = async (id)=>{
        try{
            setLoading(true)
           const res = await AdminService.getOrderDetailsByAdminThroughId(id)
           
            return res
        }catch(err){
            console.log(err.response?.data)
        }finally{
            setLoading(false)
        }
    }

    return (
        <AdminOrderContext.Provider value={{
            orders,loading,fetchOrders,updateOrderStatus,getOrderDetailByAdminThroughId
        }}>
            {children}
        </AdminOrderContext.Provider>
    )

}
export default AdminOrderProvider