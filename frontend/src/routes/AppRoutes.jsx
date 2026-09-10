import Login from '../pages/Login'
import Register from '../pages/Register'
import ProtectedRoute from '../components/ProtectedRoute'
import Profile from '../pages/Profile'
import {Routes,Route,useLocation} from "react-router-dom"
import Home from "../pages/Home"
import ProductDetails from '../pages/ProductDetails'
import Cart from "../pages/Cart"
import Address from '../pages/Address'
import Checkout from '../pages/Checkout'
import Orders from "../pages/Orders"
import OrderDetails from "../pages/OrderDetails"
import Wishlist from '../pages/Wishlist'
import ForgotPassword from '../pages/ForgotPassword'
import ResetPassword from '../pages/ResetPassword'
import AdminLayout from '../layout/AdminLayout'
import Dashboard from '../pages/Admin/Dashboard'
import Products from '../pages/Admin/products/Products'
import AddProduct from '../pages/Admin/products/AddProduct'
import EditProduct from '../pages/Admin/products/EditProduct'
import AdminOrders from "../pages/Admin/orders/Orders"
import Coupons from '../pages/Admin/coupons/Coupons'
import AddCoupon from '../pages/Admin/coupons/CouponForm'
import AdminProfile from "../pages/Admin/profile/Profile"
import Setting from '../pages/Admin/settings/Setting'
import AdminOrderDetails from '../pages/Admin/orders/OrderDetails'
import EditCoupon from '../pages/Admin/coupons/EditCoupon'
import AdminRoutes from '../components/AdminRoutes'
import Navbar from '../components/Navbar'
import NotFound from "../pages/NotFound";
import AllProducts from '../pages/AllProducts'

const AppRoutes = () => {
  const location = useLocation()
  const isAdminArea = location.pathname.startsWith("/admin")

  return (
    <div className="app-frame">
        {!isAdminArea && <Navbar />}
        <Routes>
        <Route path="/" element={<Home />}/>
         <Route path="/login" element={<Login />}/>
          <Route path="/register" element={<Register />}/>
          <Route path='/products' element={<AllProducts/>}/>

           <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>}/>
           <Route path='/product/:id' element={<ProductDetails/>}/>
           <Route path='/cart' element={<Cart />}/>
           <Route path='/address' element={<Address/>}/>
           <Route path='/checkout' element={<ProtectedRoute><Checkout /></ProtectedRoute>}/>
           <Route path='/orders' element={<ProtectedRoute><Orders /></ProtectedRoute>}/>
           <Route path='/orders/:id' element={<ProtectedRoute><OrderDetails /></ProtectedRoute>}/>
           <Route path='/wishlist' element={<ProtectedRoute><Wishlist /></ProtectedRoute>}/>
           <Route path='/forgot-password' element={<ForgotPassword />}/>
           <Route path='/reset-password/:token' element={<ResetPassword />}/>

          <Route path="/admin" element={<AdminRoutes><AdminLayout /> </AdminRoutes>}>
    <Route index element={<Dashboard />} />
    <Route path="dashboard" element={<Dashboard />} />
    <Route path="products" element={<Products />} />
    <Route path="products/add" element={<AddProduct />} />
    <Route path="products/edit/:id" element={<EditProduct />} />
    <Route path="orders" element={<AdminOrders />} />
    <Route path="orders/:id" element={<AdminOrderDetails />} />
    <Route path="coupons" element={<Coupons />} />
    <Route path="coupons/add" element={<AddCoupon />} />
    <Route path="coupons/edit/:id" element={<EditCoupon />} />
    <Route path="profile" element={<AdminProfile />} />
    <Route path="settings" element={<Setting />} />
</Route>
         <Route path='*' element={<NotFound/>}/>
        </Routes>
       </div>
  )
}

export default AppRoutes
