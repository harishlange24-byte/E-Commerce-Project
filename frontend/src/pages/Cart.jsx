import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import CartCard from "../components/CartCard";
import { CartContext } from "../context/CartContext";
import Loader from "../components/Loader";
import { MdOutlineShoppingCart } from "react-icons/md";
import { toast } from "react-toastify";

const priceFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export const Cart = () => {
  const navigate = useNavigate();
  const [coupon, setCoupon] = useState("");
  const [couponAppliedState, setCouponAppliedState] = useState(false);
  const [couponAppliedCode, setCouponAppliedCode] = useState(null);

  const {
    cart,
    loading,
    clearCart,
    totalItem,
    totalPrice,
    applyCoupon,
    removeCoupon,
  } = useContext(CartContext);

  if (loading) {
    return <Loader />;
  }

  if (!cart || (cart?.items?.length || 0) === 0) {
    return (
      <main className="min-h-screen bg-[#F8F8F8] py-4 flex items-center justify-center">
        <div className="py-20 text-center bg-white rounded-3xl shadow-lg p-12 max-w-lg w-full mx-6">
          <MdOutlineShoppingCart size={60} className="mx-auto mb-4 text-gray-400" />
          <h2 className="text-2xl font-black text-[#222B31]">
            Your Cart is Empty
          </h2>
          <p className="mt-2 text-gray-500">
            Looks like you haven't added anything yet.
          </p>
          <button
            onClick={() => navigate("/")}
            className="mt-6 px-6 py-3 rounded-full bg-[#E22227] text-white font-semibold hover:bg-[#C7080C] transition duration-300 shadow-lg"
          >
            Start Shopping
          </button>
        </div>
      </main>
    );
  }

  const couponHandle = async () => {
    try {
      await applyCoupon(coupon);
      setCouponAppliedState(true);
      setCouponAppliedCode(coupon);
      toast.success("Coupon applied successfully!");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to apply coupon");
    }
  };

  const removeHandle = async () => {
    try {
      await removeCoupon();
      setCoupon("");
      setCouponAppliedState(false);
      setCouponAppliedCode(null);
      toast.success("Coupon removed successfully!");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to remove coupon");
    }
  };

  const clearCartHandle = async () => {
    try {
      await clearCart();
      toast.success("Cart cleared successfully!");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to clear cart");
    }
  };

  const discount = Number(cart.discount || 0);
  const finalAmount = totalPrice - discount;

  return (
    <main className="min-h-screen bg-[#F8F8F8] py-4">
     <section className="max-w-7xl mx-auto mb-12 flex flex-col lg:flex-row justify-between items-center gap-6">

<div>

<p className="uppercase tracking-[5px] text-[#E22227] font-semibold">
SHOPPING BAG
</p>

<h1 className="text-5xl font-black text-[#222B31] mt-2">

Your Cart

</h1>

<p className="text-gray-500 mt-3">

{totalItem} Item(s) Ready To Checkout

</p>

</div>

<button

onClick={clearCartHandle}

className="
px-8
py-4
rounded-full
bg-red-600
hover:bg-red-700
text-white
font-bold
duration-300
"

>

Clear Cart

</button>

</section>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-[2fr_420px] gap-12">
        <div className="grid gap-4">
          {(cart?.items ?? []).map((item) => (
            <CartCard key={item.product._id} item={item} />
          ))}
        </div>

        <aside className="sticky
top-28
bg-white
rounded-[30px]
shadow-2xl
border
border-gray-100
p-8
h-fit">
          <h2 className="text-3xl font-black text-[#222B31]">
Order Summary
</h2>

<p className="text-gray-500 mt-2">
Review your order before checkout.
</p>

          <div className="mt-5 grid gap-3">
            <input
              value={coupon}
              onChange={(event) => setCoupon(event.target.value)}
              placeholder="Coupon code"
              disabled={couponAppliedState}
              className="
w-full
border
rounded-xl
p-4
outline-none
focus:border-[#E22227]
disabled:bg-gray-100
"
            />
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
              <button type="button" 
              onClick={couponHandle}
              disabled={couponAppliedState}
              className="
bg-[#E22227]
hover:bg-[#C7080C]
text-white
rounded-full
py-4
font-bold
duration-300
disabled:opacity-60
disabled:cursor-not-allowed
">
                {couponAppliedState ? "Applied" : "Apply Coupon"}
              </button>
              <button type="button" onClick={removeHandle}  className="border-2
border-[#222B31]
rounded-full
py-4
font-bold
hover:bg-[#222B31]
hover:text-white
duration-300
">
                Remove Coupon
              </button>
            </div>
          </div>

         <div className="flex justify-between">

<span className="text-gray-500">
Subtotal
</span>

<span className="font-bold">

{priceFormatter.format(totalPrice)}

</span>

</div>

<div className="flex justify-between">

<span className="text-gray-500">

Discount

</span>

<span className="font-bold text-green-600">

-{priceFormatter.format(discount)}

</span>

</div>

<hr/>

<div className="flex justify-between text-2xl font-black">

<span>

Total

</span>

<span className="text-[#E22227]">

{priceFormatter.format(finalAmount)}

</span>

</div>

          <button
            type="button"
            onClick={() => navigate("/checkout")}
            className="
mt-10
w-full
bg-[#E22227]
hover:bg-[#C7080C]
text-white
rounded-full
py-5
font-bold
text-lg
duration-300
hover:scale-[1.02]
shadow-xl
"
          >
            Proceed to Checkout
          </button>
          <div className="mt-10 space-y-4">

<div className="flex items-center gap-3">

🚚

<span>Free Shipping Above ₹999</span>

</div>

<div className="flex items-center gap-3">

🔒

<span>100% Secure Checkout</span>

</div>

<div className="flex items-center gap-3">

↩️

<span>7 Days Easy Returns</span>

</div>

</div>
        </aside>
      </div>
      
    </main>
  );
};

export default Cart;
