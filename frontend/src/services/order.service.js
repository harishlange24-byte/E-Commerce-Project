import API from "../api/axios"
export const placeOrder = (data)=>{
    return API.post("/order/placeOrder",data)
}

export const ordersDetail = ()=>{
    return API.get("/order/ordersDetail")
}

export const orderDetailById=(orderId) =>{
    return API.get(`/order/orderDetailById/${orderId}`)
}

export const cancelOrder=(orderId)=>{
    return API.patch(`/order/cancelOrder/${orderId}`)
}