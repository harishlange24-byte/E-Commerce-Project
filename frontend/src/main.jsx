import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AuthProvider from './context/AuthContext.jsx'
import ProductProvider from './context/ProductContext.jsx'
import CartProvider from './context/CartContext.jsx'
import AddressProvider from './context/AddressContext.jsx'
import OrderProvider from './context/OrderContext.jsx'
import { BrowserRouter } from 'react-router'
import WishlistProvider from './context/WishlistContext.jsx'
import AdminDashboardProvider from './context/AdminDashboardContext.jsx'
import AdminProductProvider from './context/AdminProductContext.jsx'
import AdminOrderProvider from './context/AdminOrderContext.jsx'
import AdminCouponProvider from './context/AdminCouponContext.jsx'
import AdminProvider from './context/AdminContext.jsx'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

createRoot(document.getElementById('root')).render(
<BrowserRouter>
<AuthProvider>
   <ProductProvider>
      <CartProvider>
         <AddressProvider>
             <OrderProvider>
                <WishlistProvider>
                  <AdminDashboardProvider>
                     <AdminProductProvider>
                        <AdminOrderProvider>
                           <AdminCouponProvider>
                              <AdminProvider>
                  <App />   
                              </AdminProvider>
                           </AdminCouponProvider>
                        </AdminOrderProvider>
                     </AdminProductProvider>
                  </AdminDashboardProvider>
                </WishlistProvider>
             </OrderProvider>
          </AddressProvider>
       </CartProvider>
    </ProductProvider>
 </AuthProvider>
 <ToastContainer
    position="top-right"
    autoClose={2500}
    hideProgressBar={false}
    newestOnTop
    closeOnClick
    pauseOnHover
    theme="colored"
/>
</BrowserRouter>
   
 
)
