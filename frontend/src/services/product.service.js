import API from "../api/axios"

export const getProducts = ()=>{

    return API.get("/product/products")


}

export const searchProduct = (keyword)=>{
    return API.get(`/product/search?keyword=${keyword}`)
}

export const getProductById = (id) =>{
    console.log(id)

    return API.get(`/product/${id}`)
}

export const giveReview = (id,data)=>{
         return API.post(`/product/giveReview/${id}`,data)
}

export const getReview = (id,data)=>{
    return API.get(`/product/getReview/${id}`,data)
}
export const deleteReview = (id)=>{
    return API.delete(`/product/deleteReview/${id}`)
}