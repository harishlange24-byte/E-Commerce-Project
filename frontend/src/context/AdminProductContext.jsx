import { createContext, useContext, useEffect, useState } from "react"
import * as AdminService from "../services/admin.service"
export const AdminProductContext = createContext()
function AdminProductProvider({children}){
    const [products,setProducts]  = useState([])
    const [loading,setLoading] = useState(false)
   
    const fetchProducts = async() =>{
        try{
            setLoading(true)
            const res = await AdminService.fetchProducts()
            setProducts(res.data.products)

        }catch(err){
            console.log(err.response?.data)
            throw err
        }finally{
            setLoading(false)
        }
    }
    useEffect(()=>{
        fetchProducts()
    },[])

    const addProduct =async (data)=>{
        try{
            setLoading(true)
          const res =  await AdminService.AddProduct(data)
            await fetchProducts()
            return res
        }catch(err){
            console.log(err.response?.data)
            throw err
        }finally{
            setLoading(false)
        }
    }

    const updateProduct = async (id,data)=>{
        try{
            setLoading(true)
           const res = await AdminService.updateProduct(id,data)
            await fetchProducts()
           
            return res;
        }catch(err){
            console.log(err.response?.data)
            throw err
        }finally{
            setLoading(false)
        }
    }
    const deleteProduct = async(id)=>{
        try{
            setLoading(true)
           const res =  await AdminService.deleteProduct(id)
            await fetchProducts()

            return res
        }catch(err){
            console.log(err.response?.data)

            throw err
        }finally{
            setLoading(false)
        }
    }
    
const searchProducts = async(params)=>{
    try{
        setLoading(true)
        const res = await AdminService.searchProducts(params)
        setProducts(res.data.products)
        return res;
    }catch(err){
        console.log(err.response?.data)
        throw err;
    }finally{setLoading(false)}
}
    
    return (
        <AdminProductContext.Provider
        value={{
            products,
            loading,
            fetchProducts,
            updateProduct,
            deleteProduct,
            addProduct,
            searchProducts
        }}>
            {children}
        </AdminProductContext.Provider>
    )

    

}
export default AdminProductProvider