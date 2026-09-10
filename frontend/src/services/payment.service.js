import API from "../api/axios";

export const createPaymentOrder = () => {
    return API.post("/payment/createPaymentOrder");
};

export const verifyPayment = (data) => {
    return API.post("/payment/verifyPayment", data);
};