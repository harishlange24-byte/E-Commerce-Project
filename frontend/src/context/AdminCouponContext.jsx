import { createContext, useEffect, useState } from "react"
import * as AdminService from "../services/admin.service"

 export const AdminCouponContext   = createContext()
function AdminCouponProvider({children}){
    const [ loading,setLoading] = useState(false)
    const [coupons,setCoupons] = useState([])
     const getAllCoupons = async ()=>{
        try{
            setLoading(true)
            const res = await AdminService.getAllCoupons()
            setCoupons(res.data.coupons)
        }catch(err){
            console.log(err.response?.data)
        }finally{
            setLoading(false)
        }
     }
     useEffect(()=>{
        getAllCoupons()
     },[])

     const searchCoupons = async(params)=>{
        try{
            setLoading(true)
            const res = await AdminService.searchCoupon(params)
            setCoupons(res.data.coupons)
        }catch(err){
            console.log(err.response?.data)
        }finally{
            setLoading(false)
        }
     }
      
       const getCouponById = async(id)=>{
        try{
            setLoading(true)
            const res = await AdminService.getCouponById(id)
            return res
        }catch(err){
            console.log(err.response?.data)
        }finally{
            setLoading(false)
        }
       }

     const createCoupon = async (data)=>{
        try{
            setLoading(true)
            await AdminService.createCoupon(data)
            await getAllCoupons()
        }catch(err){
            console.log(err.response?.data)
        }finally{
            setLoading(false)
        }
     }
     const updateCoupon = async (id,data) => {
        try{
            setLoading(true)
            const res = await AdminService.updateCoupon(id,data)
            await getAllCoupons()
            return res
        }catch(err){
            console.log(err.response?.data)
        }finally{
            setLoading(false)
        }
     }
     const deleteCoupon= async(id)=>{
        try{
            setLoading(true)
            const res = await AdminService.deleteCoupon(id)
            await getAllCoupons()
            return res
        }catch(err){
            console.log(err.response?.data)
        }finally{
            setLoading(false)
        }
     }
     return(
        <AdminCouponContext.Provider
        value={{
            coupons,
            loading,
            getAllCoupons,
            updateCoupon,
            createCoupon,
            deleteCoupon,
            getCouponById,
            searchCoupons
        }}>
            {children}
        </AdminCouponContext.Provider>
     )
}

export default AdminCouponProvider