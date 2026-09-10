import { create } from "axios"
import { createContext, useEffect, useState } from "react"
import * as productService from "../services/product.service";

export const ProductContext = createContext()
function ProductProvider({children}){

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false)
    const [search,setSearch] = useState("")
    const [sort,setSort] = useState("")
    const [selectedCategory,setSelectedCategory] = useState([])
    const [currentPage,setCurrentPage] = useState(1)
    const productPerPage = 8;
    const [reviews,setReviews] = useState([])
    const [avgRating,setAvgRating] = useState(0)
    const [numReviews,setNumReviews] = useState(0)
    
    const fetchProducts = async()=>{

        try{
            setLoading(true)
        const res = await productService.getProducts()
    

   
        setProducts(res.data.products)
    
  }catch(err){
    console.log(err)
  }
  finally{
    setLoading(false)
  }
}
 useEffect(()=>{
    fetchProducts()
  },[])

const fetchReviews = async(id)=>{
    try{
        const res = await productService.getReview(id)
        setReviews(res.data.reviews)
        setAvgRating(res.data.avgRating)
        setNumReviews(res.data.numReviews)
    }catch(err){
        console.log(err.response?.data)
    }
}



return (
    <ProductContext.Provider
    value={
        {products,
            loading,
            fetchProducts,
            search,
            setSearch,
            sort,
            setSort,
            selectedCategory,
            setSelectedCategory,
            productPerPage,
            currentPage,
            setCurrentPage,
            reviews,avgRating,
            numReviews,
            fetchReviews
        }
    }>
        {children}
    </ProductContext.Provider>
)
}

export default ProductProvider;
