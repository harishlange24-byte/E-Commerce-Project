import React from 'react'
import { useState } from 'react'
import { createContext } from 'react'
import * as AdminService from "../services/admin.service"
import { useEffect } from 'react'
export const AdminDashboardContext = createContext()
function AdminDashboardProvider({children}){
    const [profileData,setProfileData] = useState(null)
    const [dashboardData,setDashboardData] = useState(null)
    const [recentOrdersData,setRecentOrdersData] = useState([])
    const [monthlyRevenueData,setMonthlyRevenueData] = useState([])
    const [topSellingProductData,setTopSellingProductData] = useState([])
    const [getLowStockProductData,setGetLowStockProductData] = useState([])
    
     
    const [loading,setLoading] = useState(false)
    const profile =  async()=>{
        try{
            setLoading(true)
            const res = await AdminService.profile()
            setProfileData(res.data)
            

        }catch(err){
            console.log(err.response?.data)
        }finally{
            setLoading(false)
        }
    }
    

    const dashboard =async ()=>{
        try{
            setLoading(true)
            const res = await AdminService.dashboard()
             setDashboardData(res.data)

        }catch(err){
            console.log(err.response?.data)
        }finally{
            setLoading(false)
        }
    }
    
    const recentOrders = async()=>{
        try{
            setLoading(true)
            const res = await AdminService.recentOrders()
             setRecentOrdersData(res.data.recentOrders)

        }catch(err){
            console.log(err.response?.data)
        }finally{
            setLoading(false)
        }
    }
    
    const topSellingProduct =async ()=>{
        try{
            setLoading(true)
            const res = await AdminService.topSellingProduct()
             setTopSellingProductData(res.data.topProduct)

        }catch(err){
            console.log(err.response?.data)
        }finally{
            setLoading(false)
        }
    }
    
    const monthlyRevenue =async ()=>{
        try{
            setLoading(true)
            const res = await AdminService.monthlyRevenue()
            setMonthlyRevenueData(res.data)

        }catch(err){
            console.log(err.response?.data)
        }finally{
            setLoading(false)
        }
    }
    
    const getLowStockProduct =async ()=>{
        try{
            setLoading(true)
            const res = await AdminService.getLowStockProduct()
            setGetLowStockProductData(res.data.product)

        }catch(err){
            console.log(err.response?.data)
        }finally{
            setLoading(false)
        }
    }
    useEffect(()=>{
        profile()
    dashboard()
    recentOrders()
    topSellingProduct()
    monthlyRevenue()
    getLowStockProduct()
},[])
  return (
    <AdminDashboardContext.Provider
    value={{
        profile,
        dashboard,
        recentOrders,
        topSellingProduct,
        monthlyRevenue,
        getLowStockProduct,
        loading,
        profileData,
        dashboardData,
        topSellingProductData,
        monthlyRevenueData,
        recentOrdersData,
        getLowStockProductData
    }}>
        {children}
    </AdminDashboardContext.Provider>
  )
}

export default AdminDashboardProvider