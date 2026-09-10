import React, { useContext, useEffect } from 'react'
import { useParams } from 'react-router'
import { OrderContext } from '../context/OrderContext'
import { CartContext } from '../context/CartContext'
import Loader from '../components/Loader'

const OrderDetails = () => {
  const {id} = useParams()
  const {fetchOrderById,currentOrder,loading,cancelOrder} = useContext(OrderContext)
  const {cart,totalPrice} = useContext(CartContext)
    useEffect(()=>{
      fetchOrderById(id)
    },[id])
    if (loading) {
    return <Loader/>;
}

if (!currentOrder) {
    return <Loader/>;
}
    console.log(currentOrder)
    const address = currentOrder.shippingAddress


     const cancelHandle =async ()=>{
      const confirm = window.confirm(
        "Are you sure you want to cancel this order?"
      );
      if(!confirm){
        return;
      }

      await cancelOrder(id)
    }
    const totalItem = currentOrder.items.reduce(
           (total,item) => total+(item.quantity),0
    )
  return (
    <div>
      <h3>{currentOrder._id}</h3>
      <h3>{new Date(currentOrder.createdAt).toLocaleDateString()}</h3>

      {currentOrder.items.map(item=>{
        return <div key={item._id}>
          <img src={item.product.image}  width={120}/>
          <p>title :{item.product.title}</p>
           <p>price :{item.product.price}</p>
          <p>Quantity : {item.quantity}</p>
          <p>Total : {item.quantity * item.product.price}</p>
          </div>
      })}

      <h4>Order Status : {currentOrder.orderStatus}</h4>
      <h4>Payment Method  : {currentOrder.paymentMethod}</h4>
      <h4>PaymentStatus : {currentOrder.paymentStatus}</h4>
 
 <p>{address.fullName}</p>
      
       <p>{address.phone}</p>
      
       <p>{address.city}</p>
      
       <p>{address.state}</p>
      
       <p>{address.country}</p>
      
       <p>{address.addressLine1}</p>
      
      <p>{address.pincode}</p>
      
       
         
      
       <h4>totalItem : {totalItem}</h4>
      <h4>subtotal : {currentOrder.totalAmount}</h4>
     
      


       
    
    { (
            currentOrder.orderStatus === "PENDING" || currentOrder.orderStatus === "PLACED" || currentOrder.orderStatus === "PROCESSING"

           )&& (
            <button onClick={cancelHandle} >Cancel Order</button>
           )
           }
  
          
    </div>
  )
}

export default OrderDetails