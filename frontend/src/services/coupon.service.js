import API from "../api/axios"

export const createCoupon = (data)=>{
    return API.post("/coupon/create",data)
}

export const getAllCoupons  = ()=>{
    return API.get("/coupon/get")
}

export const updateCoupons = (CouponId,data) =>{
            return API.patch(`/coupon/update/${CouponId}`,data)
}

export const applyCoupon = (code)=>{
    return API.post("/coupon/apply",{code})
}
export const removeCoupon = ()=>{
    return API.delete("/coupon/remove")
}
