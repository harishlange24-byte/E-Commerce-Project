import { createContext, useContext, useEffect, useState } from "react";
import * as CartService from "../services/cart.service";
import { AuthContext } from "./AuthContext";
import * as CouponService from "../services/coupon.service";
import { toast } from "react-toastify";

export const CartContext = createContext();

function CartProvider({ children }) {
  const [totalItem, setTotalItem] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const [cart, setCart] = useState(null);
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(false);
  const [couponsLoading, setCouponsLoading] = useState(false);
  const { user } = useContext(AuthContext);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const res = await CartService.getCart();
      setCart(res.data.cart);
    } catch (err) {
      if (err.response?.status !== 401) console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchCart();
    } else {
      setCart(null);
    }
  }, [user]);

  const fetchCoupons = async () => {
    try {
      setCouponsLoading(true);
      const res = await CouponService.getAllCoupons();
      setCoupons(res.data.coupons || []);
    } catch (err) {
      if (err.response?.status !== 401) {
        console.log(err.response?.data);
      }
    } finally {
      setCouponsLoading(false);
    }
  };

  useEffect(() => {
    if (user) fetchCoupons();
    else setCoupons([]);
  }, [user]);

  useEffect(() => {
    if (cart?.items) {
      const calculateTotalItem = cart.items.reduce(
        (total, item) => total + item.quantity,
        0
      );
      setTotalItem(calculateTotalItem);
      const calculateTotalPrice = cart.items.reduce(
        (total, item) => total + item.product.price * item.quantity,
        0
      );
      setTotalPrice(calculateTotalPrice);
    } else {
      setTotalItem(0);
      setTotalPrice(0);
    }
  }, [cart]);

  const addItem = async (productId) => {
    try {
      setLoading(true);
      await CartService.addToCart(productId);
      await fetchCart();
    } catch (err) {
      console.log(err.response?.data);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const removeItem = async (productId) => {
    try {
      setLoading(true);
      await CartService.removeFromCart(productId);
      await fetchCart();
    } catch (err) {
      console.log(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteItem = async (productId) => {
    try {
      setLoading(true);
      await CartService.deleteFromCart(productId);
      await fetchCart();
    } catch (err) {
      console.log(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const clearCart = async () => {
    try {
      setLoading(true);
      await CartService.clearCart();
      await fetchCart();
    } catch (err) {
      console.log(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const applyCoupon = async (code) => {
    try {
      const res = await CouponService.applyCoupon(code);
      toast.success(res?.data?.message || "Coupon applied!");
      await fetchCart();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to apply coupon");
      throw err;
    }
  };

  const removeCoupon = async () => {
    try {
      await CouponService.removeCoupon();
      toast.success("Coupon removed");
      await fetchCart();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to remove coupon");
      throw err;
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        coupons,
        couponsLoading,
        setCoupons,
        loading,
        totalItem,
        totalPrice,
        fetchCart,
        addItem,
        removeItem,
        deleteItem,
        clearCart,
        fetchCoupons,
        applyCoupon,
        removeCoupon,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;
