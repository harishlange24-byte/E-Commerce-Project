import React, { useContext, useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { AddressContext } from "../context/AddressContext";
import { OrderContext } from "../context/OrderContext";
import * as PaymentService from "../services/payment.service";
import { toast } from "react-toastify";
import {
  FaTag,
  FaCheck,
  FaTimes,
  FaMapMarkerAlt,
  FaExclamationTriangle,
} from "react-icons/fa";

const priceFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const Checkout = () => {
  const navigate = useNavigate();

  const {
    cart,
    totalItem,
    totalPrice,
    fetchCart,
    coupons,
    couponsLoading,
    applyCoupon,
    removeCoupon,
  } = useContext(CartContext);

  const { address, loading: addressLoading, lastSavedAddressId } =
    useContext(AddressContext);

  const { placeNewOrder } = useContext(OrderContext);

  const addressSectionRef = useRef(null);
  const couponSectionRef = useRef(null);

  const [selectedAddress, setSelectedAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [addressWarning, setAddressWarning] = useState(false);
  const [couponInput, setCouponInput] = useState("");
  const [couponMinOrderWarning, setCouponMinOrderWarning] = useState(null);
  const [placingOrder, setPlacingOrder] = useState(false);

  const redirecting = useRef(false);
  useEffect(() => {
    if (addressLoading || redirecting.current) return;

    if (!address || address.length === 0) {
      redirecting.current = true;
      navigate("/address?from=checkout", { replace: true });
    }
  }, [address, addressLoading, navigate]);

  useEffect(() => {
    if (address && address.length > 0) {
      if (selectedAddress && address.some((a) => a._id === selectedAddress)) {
        return;
      }

      const preferred = lastSavedAddressId
        ? address.find((a) => a._id === lastSavedAddressId)
        : null;

      const pick = preferred || address[0];
      if (pick) setSelectedAddress(pick._id);
    }
  }, [address, lastSavedAddressId, selectedAddress]);

  const validateCouponMinAmount = (coupon) => {
    const minAmount = Number(coupon?.minimumOrderAmount || 0);
    if (minAmount > 0 && totalPrice < minAmount) {
      setCouponMinOrderWarning(
        `Minimum order amount of ${priceFormatter.format(
          minAmount
        )} required for this coupon. Your cart total is ${priceFormatter.format(
          totalPrice
        )}.`
      );
      couponSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      return false;
    }
    setCouponMinOrderWarning(null);
    return true;
  };

  const handleApplyCoupon = async (code, couponFromList = null) => {
    if (!code) return;
    if (cart?.coupon) {
      toast.info("A coupon is already applied. Remove it first.");
      return;
    }
    const coupon =
      couponFromList || coupons.find((c) => c.code?.toUpperCase() === code.toUpperCase());

    if (coupon && !validateCouponMinAmount(coupon)) {
      toast.warning("Cart value too low for this coupon");
      return;
    }

    try {
      await applyCoupon(code);
      setCouponInput(code.toUpperCase());
      setCouponMinOrderWarning(null);
    } catch (err) {
      // error toast already in context
    }
  };

  const handleRemoveCoupon = async () => {
    try {
      await removeCoupon();
      setCouponInput("");
      setCouponMinOrderWarning(null);
    } catch (err) {
      // error toast already in context
    }
  };

  const handleManualApplyCoupon = async () => {
    const code = couponInput.trim().toUpperCase();
    if (!code) {
      toast.warning("Enter a coupon code first");
      return;
    }
    await handleApplyCoupon(code);
  };

  const placeHandler = async () => {
    if (!selectedAddress) {
      toast.warning("Select Address First");
      setAddressWarning(true);
      addressSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      setTimeout(() => setAddressWarning(false), 2500);
      return;
    }

    if (placingOrder) return;

    try {
      setPlacingOrder(true);

      if (paymentMethod === "COD") {
        await placeNewOrder({
          addressId: selectedAddress,
          paymentMethod: "COD",
        });
        return;
      }

      const res = await PaymentService.createPaymentOrder();
      const { orderId, amount, currency, key } = res.data;

      const options = {
        key,
        amount,
        currency,
        name: "Your Store",
        description: "Order Payment",
        order_id: orderId,
        handler: async function (response) {
          try {
            const verifyRes = await PaymentService.verifyPayment({
              addressId: selectedAddress,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });

            toast.success(verifyRes?.data?.message || "Payment successful!");
            await fetchCart();
            navigate("/orders");
          } catch (err) {
            console.log(err.response?.data);
            toast.error("Payment Verification Failed");
          }
        },
        modal: {
          ondismiss: function () {
            toast.info("Payment Cancelled");
          },
        },
        theme: {
          color: "#E22227",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", function (response) {
        console.log(response.error);
        toast.error("Payment Failed");
      });
      rzp.open();
    } catch (err) {
      console.log(err.response?.data);
      toast.error(err?.response?.data?.message || "Unable to process order.");
    } finally {
      setPlacingOrder(false);
    }
  };

  if (!cart) {
    return (
      <main className="min-h-screen bg-[#F8F8F8] flex items-center justify-center">
        <div className="bg-white rounded-3xl shadow-lg p-10 text-center">
          <p className="text-gray-500">Loading Cart…</p>
        </div>
      </main>
    );
  }

  if (!cart.items || cart.items.length === 0) {
    return (
      <main className="min-h-screen bg-[#F8F8F8] flex items-center justify-center px-5">
        <div className="bg-white rounded-3xl shadow-xl p-12 text-center max-w-lg w-full border border-gray-100">
          <h2 className="text-3xl font-black text-[#222B31] mb-3">
            Your cart is empty
          </h2>
          <p className="text-gray-500 mb-8">
            Add some products before checking out.
          </p>
          <button
            onClick={() => navigate("/")}
            className="px-8 py-3 rounded-full bg-[#E22227] text-white font-semibold hover:bg-[#C7080C] transition shadow-lg"
          >
            Start Shopping
          </button>
        </div>
      </main>
    );
  }

  const appliedCoupon = cart?.coupon;
  const discount = Number(cart.discount || 0);
  const finalAmount = totalPrice - discount;

  return (
    <main className="min-h-screen bg-[#F8F8F8] py-8 sm:py-14">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[2fr_420px] gap-8 lg:gap-10 px-5 sm:px-6">
        <div className="space-y-8">
          <div
            ref={addressSectionRef}
            className={`bg-white rounded-[30px] shadow-xl p-6 sm:p-8 border border-gray-100 transition ${
              addressWarning
                ? "ring-2 ring-red-500 ring-opacity-75 animate-pulse"
                : ""
            }`}
          >
            <div className="flex items-center gap-3 mb-6">
              <FaMapMarkerAlt className="text-[#E22227]" />
              <div>
                <p className="uppercase tracking-[4px] text-[#E22227] font-semibold text-sm">
                  Delivery Address
                </p>
                <h2 className="text-3xl sm:text-4xl font-black mt-1 text-[#222B31]">
                  Choose Address
                </h2>
              </div>
            </div>

            {addressWarning && (
              <div className="mb-5 flex items-start gap-3 rounded-2xl border-2 border-red-200 bg-red-50 p-4 text-red-700">
                <FaExclamationTriangle
                  className="mt-1 flex-shrink-0 text-red-500"
                  size={18}
                />
                <div>
                  <p className="font-bold">Address required</p>
                  <p className="text-sm mt-1">
                    Please select a delivery address before placing your order.
                  </p>
                </div>
              </div>
            )}

            <div className="space-y-4">
              {address.map((item) => {
                const isSelected = selectedAddress === item._id;
                const isRecent = lastSavedAddressId
                  ? item._id === lastSavedAddressId
                  : false;
                return (
                  <label
                    key={item._id}
                    className={`border-2 rounded-2xl p-5 cursor-pointer block duration-300 transition ${
                      isSelected
                        ? "border-[#E22227] bg-red-50"
                        : "border-gray-200 hover:border-[#E22227]"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <input
                        type="radio"
                        value={item._id}
                        checked={isSelected}
                        onChange={(e) => setSelectedAddress(e.target.value)}
                        className="mt-1 accent-[#E22227] h-5 w-5"
                      />
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-bold text-xl text-[#222B31]">
                            {item.fullName}
                          </h3>
                          {isRecent && (
                            <span className="inline-flex items-center gap-1 text-xs font-bold rounded-full bg-green-100 text-green-700 px-3 py-1">
                              <FaCheck size={12} />
                              Recently Used
                            </span>
                          )}
                          {isSelected && (
                            <span className="inline-flex items-center gap-1 text-xs font-bold rounded-full bg-[#E22227]/10 text-[#E22227] px-3 py-1">
                              <FaCheck size={12} />
                              Selected
                            </span>
                          )}
                        </div>
                        <p className="text-gray-500 mt-1">
                          📞 {item.phone}
                        </p>
                        <p className="text-gray-600 mt-2 leading-7">
                          {item.addressLine1}
                          <br />
                          {item.city}, {item.state}
                          <br />
                          {item.country} - {item.pincode}
                        </p>
                      </div>
                    </div>
                  </label>
                );
              })}
            </div>

            <button
              onClick={() => navigate("/address?from=checkout")}
              className="mt-5 text-sm font-bold text-[#E22227] hover:underline"
            >
              + Add / Manage more addresses
            </button>
          </div>

          <div
            ref={couponSectionRef}
            className="bg-white rounded-[30px] shadow-xl p-6 sm:p-8 border border-gray-100"
          >
            <div className="flex items-center gap-3 mb-6">
              <FaTag className="text-[#E22227]" />
              <div>
                <p className="uppercase tracking-[4px] text-[#E22227] font-semibold text-sm">
                  Offers
                </p>
                <h2 className="text-3xl font-black mt-1 text-[#222B31]">
                  Available Coupons
                </h2>
              </div>
            </div>

            {couponsLoading && (
              <div className="text-center py-4 text-gray-500">
                Loading coupons…
              </div>
            )}

            {!couponsLoading && coupons.length === 0 && (
              <div className="text-center py-6 text-gray-500 border border-dashed border-gray-200 rounded-2xl">
                No coupons available right now.
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-4 mt-4">
              {coupons.map((coupon) => {
                const minAmount = Number(coupon.minimumOrderAmount || 0);
                const isBelowMin = minAmount > 0 && totalPrice < minAmount;
                const isThisApplied =
                  appliedCoupon &&
                  (appliedCoupon.code === coupon.code ||
                    appliedCoupon._id === coupon._id ||
                    appliedCoupon.couponId?._id === coupon._id ||
                    (typeof appliedCoupon === "string" &&
                      appliedCoupon === coupon.code));
                const anyApplied = !!appliedCoupon;

                return (
                  <div
                    key={coupon._id}
                    className={`border-2 border-dashed rounded-2xl p-5 transition ${
                      isThisApplied
                        ? "border-green-500 bg-green-50"
                        : "border-[#E22227]/40 hover:border-[#E22227] bg-white"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-bold text-lg text-[#222B31]">
                          {coupon.title}
                        </h3>
                        <div className="mt-2 inline-block px-3 py-1 rounded-full bg-gray-100 font-mono text-sm text-[#222B31]">
                          {coupon.code}
                        </div>
                      </div>
                    </div>

                    {coupon.description && (
                      <p className="text-gray-500 text-sm mt-3">
                        {coupon.description}
                      </p>
                    )}

                    <div className="text-sm mt-2 font-bold text-[#E22227] flex flex-wrap gap-x-3 gap-y-1">
                      <span>
                        {coupon.discountType === "PERCENTAGE"
                          ? `${coupon.discountValue}% OFF${
                              coupon.maximumDiscount
                                ? ` up to ₹${coupon.maximumDiscount}`
                                : ""
                            }`
                          : `Flat ₹${coupon.discountValue} OFF`}
                      </span>
                      {minAmount > 0 && (
                        <span
                          className={`font-semibold ${
                            isBelowMin ? "text-red-600" : "text-gray-600"
                          }`}
                        >
                          • Min ₹{minAmount}
                        </span>
                      )}
                    </div>

                    {isBelowMin && !isThisApplied && (
                      <p className="mt-2 text-xs text-red-600 flex items-center gap-1">
                        <FaExclamationTriangle size={12} />
                        Add items worth ₹{minAmount - totalPrice} more to use
                        this coupon
                      </p>
                    )}

                    <button
                      onClick={() => handleApplyCoupon(coupon.code, coupon)}
                      disabled={
                        isThisApplied || anyApplied || isBelowMin || couponsLoading
                      }
                      className={`mt-4 w-full py-2.5 rounded-full font-bold transition flex items-center justify-center gap-2 ${
                        isThisApplied
                          ? "bg-green-600 text-white cursor-not-allowed"
                          : anyApplied
                          ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                          : isBelowMin
                          ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                          : "bg-[#E22227] text-white hover:bg-[#C7080C]"
                      }`}
                    >
                      {isThisApplied ? (
                        <>
                          <FaCheck size={14} />
                          Applied
                        </>
                      ) : (
                        "Apply"
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-[30px] shadow-xl p-6 sm:p-8 border border-gray-100">
            <p className="uppercase tracking-[4px] text-[#E22227] font-semibold text-sm">
              Payment
            </p>
            <h2 className="text-3xl sm:text-4xl font-black mt-2 text-[#222B31]">
              Choose Method
            </h2>

            <div className="space-y-4 mt-8">
              <label
                className={`border-2 rounded-2xl p-5 cursor-pointer flex items-center gap-5 transition ${
                  paymentMethod === "COD"
                    ? "border-[#E22227] bg-red-50"
                    : "border-gray-200 hover:border-[#E22227]"
                }`}
              >
                <input
                  type="radio"
                  value="COD"
                  checked={paymentMethod === "COD"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="accent-[#E22227] h-5 w-5"
                />
                <div>
                  <h3 className="font-bold text-lg text-[#222B31]">
                    Cash On Delivery
                  </h3>
                  <p className="text-gray-500">Pay when product arrives.</p>
                </div>
              </label>

              <label
                className={`border-2 rounded-2xl p-5 cursor-pointer flex items-center gap-5 transition ${
                  paymentMethod === "ONLINE"
                    ? "border-[#E22227] bg-red-50"
                    : "border-gray-200 hover:border-[#E22227]"
                }`}
              >
                <input
                  type="radio"
                  value="ONLINE"
                  checked={paymentMethod === "ONLINE"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="accent-[#E22227] h-5 w-5"
                />
                <div>
                  <h3 className="font-bold text-lg text-[#222B31]">
                    Online Payment
                  </h3>
                  <p className="text-gray-500">
                    UPI • Card • NetBanking • Wallets
                  </p>
                </div>
              </label>
            </div>
          </div>
        </div>

        <div>
          <div className="bg-white rounded-[30px] shadow-xl p-6 sm:p-8 sticky top-28 border border-gray-100">
            <p className="uppercase tracking-[4px] text-[#E22227] font-semibold text-sm">
              Order Summary
            </p>
            <h2 className="text-3xl sm:text-4xl font-black mt-2 text-[#222B31]">
              Summary
            </h2>

            <div className="mt-6">
              <label className="block text-sm font-bold mb-2 text-gray-700">
                Apply Coupon Code
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => {
                    setCouponInput(e.target.value.toUpperCase());
                    if (couponMinOrderWarning) setCouponMinOrderWarning(null);
                  }}
                  placeholder="ENTER CODE"
                  disabled={!!appliedCoupon}
                  className="flex-1 rounded-full border px-4 py-2.5 outline-none focus:border-[#E22227] font-mono text-sm disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed"
                />
                {appliedCoupon ? (
                  <button
                    onClick={handleRemoveCoupon}
                    className="px-5 py-2.5 rounded-full font-bold bg-gray-600 text-white hover:bg-gray-700 transition flex items-center gap-2"
                  >
                    <FaTimes size={14} />
                    Remove
                  </button>
                ) : (
                  <button
                    onClick={handleManualApplyCoupon}
                    disabled={!couponInput.trim()}
                    className={`px-5 py-2.5 rounded-full font-bold transition flex items-center gap-2 ${
                      !couponInput.trim()
                        ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                        : "bg-[#E22227] text-white hover:bg-[#C7080C]"
                    }`}
                  >
                    <FaCheck size={14} />
                    Apply
                  </button>
                )}
              </div>

              {appliedCoupon && (
                <div className="mt-3 flex items-center gap-2 text-sm font-bold text-green-600 bg-green-50 border border-green-200 rounded-2xl px-3 py-2">
                  <FaCheck size={14} />
                  Coupon{" "}
                  <span className="font-mono bg-white px-2 py-0.5 rounded">
                    {appliedCoupon.code ||
                      (typeof appliedCoupon === "string"
                        ? appliedCoupon
                        : appliedCoupon.couponId?.code || "APPLIED")}
                  </span>{" "}
                  applied successfully.
                </div>
              )}

              {couponMinOrderWarning && (
                <div className="mt-3 flex items-start gap-2 text-sm text-red-700 bg-red-50 border border-red-200 rounded-2xl px-3 py-2">
                  <FaExclamationTriangle
                    className="mt-0.5 flex-shrink-0"
                    size={14}
                  />
                  <div>{couponMinOrderWarning}</div>
                </div>
              )}
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Items ({totalItem})</span>
                <span className="font-semibold">{priceFormatter.format(totalPrice)}</span>
              </div>

              <hr className="border-gray-100" />

              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-semibold">{priceFormatter.format(totalPrice)}</span>
              </div>

              <div className="flex justify-between text-green-600 font-semibold">
                <span>Discount</span>
                <span>-{priceFormatter.format(discount)}</span>
              </div>

              <hr className="border-gray-200 border-t-2" />

              <div className="flex justify-between text-2xl font-black items-end">
                <span>Total</span>
                <span className="text-[#E22227]">
                  {priceFormatter.format(finalAmount)}
                </span>
              </div>
            </div>

            <button
              disabled={!selectedAddress || placingOrder}
              onClick={placeHandler}
              className={`w-full mt-8 rounded-full py-5 font-bold text-lg duration-300 flex items-center justify-center gap-2 ${
                selectedAddress && !placingOrder
                  ? "bg-[#E22227] hover:bg-[#C7080C] text-white shadow-lg"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              {placingOrder ? (
                "Processing…"
              ) : (
                <>
                  {paymentMethod === "COD" ? "Place Order (COD)" : "Pay Now"}
                </>
              )}
            </button>

            {!selectedAddress && (
              <p className="mt-3 text-center text-sm text-red-600 font-semibold">
                * Select a delivery address first
              </p>
            )}

            <div className="space-y-3 mt-8 text-gray-600 text-sm">
              <div className="flex items-center gap-3">🚚 Free Shipping on ₹999+</div>
              <div className="flex items-center gap-3">🔒 Secure Payment</div>
              <div className="flex items-center gap-3">↩ 7 Days Easy Returns</div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Checkout;
