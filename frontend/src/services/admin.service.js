import API from "../api/axios"

export const getAdminprofile = ()=>{
    return API.get("/auth/Admin")
}

export const changePassword = (data) => {
    return API.patch("/auth/changePassword", data);
}
export const updateAdminProfile = (data) => {
    return API.patch("/auth/updateProfile", data);
}

export const dashboard = ()=>{
    return API.get("/admin/dashboard")
}
export const recentOrders = ()=>{
    return API.get("/admin/recentOrders")
}
export const topSellingProduct = ()=>{
    return API.get("/admin/topSellingProduct")
}
export const monthlyRevenue = ()=>{
    return API.get("/admin/monthlyRevenue")

}
export const getLowStockProduct = ()=>{
    return API.get("/admin/getLowStockProduct")
}
export const fetchProducts = ()=>{
    return API.get("/product/products")
}

export const AddProduct = (data)=>{
    return API.post("/product/create",data)
}
export const updateProduct = (id,data)=>{
    return API.patch(`/product/update/${id}`,data)
}
export const deleteProduct = (id)=>{
       return API.delete(`/product/delete/${id}`)
}
export const searchProducts=(params)=>{
    return API.get("/product/filter",{params})
}
export const getOrderDetails = (params)=>{
    return API.get("/order/orderDetailByAdmin",{params})

}

export const getOrderDetailsByAdminThroughId=(id)=>{
    return API.get(`/order/orderDetailByAdminThroughId/${id}`)
}
export const updateOrderStatus = (id,data)=>{
    return API.patch(`/order/updateOrderStatus/${id}`,data)
}
export const getAllCoupons = ()=>{
    return API.get("/coupon/get")
}
export const getCouponById=(id)=>{
    return API.get(`/coupon/getCouponById/${id}`)
}

export const createCoupon=(data)=>{
    return API.post("/coupon/create",data)
}
export const updateCoupon=(id,data)=>{
       return API.patch(`/coupon/update/${id}`,data)
}
export const deleteCoupon=(id)=>{
       return API.delete(`/coupon/deleteCoupon/${id}`)
}

export const searchCoupon = (params) => {
    return API.get("/coupon/search", { params });
}



