import React, { useContext, useState } from "react";
import { AdminCouponContext } from "../../../context/AdminCouponContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const CouponForm = () => {
  const navigate = useNavigate();

  const { createCoupon } = useContext(AdminCouponContext);

  const [formData, setFormData] = useState({
    title: "",
    code: "",
    description: "",
    discountType: "",
    discountValue: "",
    minimumOrderAmount: "",
    maximumDiscount: "",
    usageLimit: "",
    startingDate: "",
    expiryDate: "",
  });

  const changeHandler = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const formHandler = async (e) => {
    e.preventDefault();

    try {
      await createCoupon(formData);

      toast.success("Coupon Created Successfully");

      navigate("/admin/coupons");
    } catch (err) {
      console.log(err.response?.data);
      toast.error(err.response?.data);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">

      <div className="mb-8">

        <h1 className="text-4xl font-bold text-[#222B31]">
          Create Coupon
        </h1>

        <p className="text-gray-500 mt-2">
          Create promotional coupons for your customers.
        </p>

      </div>

      <form
        onSubmit={formHandler}
        className="bg-white rounded-2xl shadow-lg p-8 space-y-8"
      >

        <div className="grid md:grid-cols-2 gap-6">

          <div>

            <label className="font-semibold">
              Coupon Title
            </label>

            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={changeHandler}
              placeholder="Summer Sale"
              required
              className="w-full mt-2 border rounded-xl px-4 py-3 focus:border-[#E22227] outline-none"
            />

          </div>

          <div>

            <label className="font-semibold">
              Coupon Code
            </label>

            <input
              type="text"
              name="code"
              value={formData.code}
              onChange={changeHandler}
              placeholder="SUMMER50"
              required
              className="w-full mt-2 border rounded-xl px-4 py-3 uppercase focus:border-[#E22227] outline-none"
            />

          </div>

        </div>

        <div>

          <label className="font-semibold">
            Description
          </label>

          <textarea
            rows={4}
            name="description"
            value={formData.description}
            onChange={changeHandler}
            placeholder="Coupon description..."
            required
            className="w-full mt-2 border rounded-xl px-4 py-3 resize-none focus:border-[#E22227] outline-none"
          />

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          <div>

            <label className="font-semibold">
              Discount Type
            </label>

            <select
              name="discountType"
              value={formData.discountType}
              onChange={changeHandler}
              required
              className="w-full mt-2 border rounded-xl px-4 py-3 focus:border-[#E22227] outline-none"
            >
              <option value="">
                Select Type
              </option>

              <option value="PERCENTAGE">
                Percentage
              </option>

              <option value="FIXED">
                Fixed Amount
              </option>

            </select>

          </div>

          <div>

            <label className="font-semibold">
              Discount Value
            </label>

            <input
              type="number"
              name="discountValue"
              value={formData.discountValue}
              onChange={changeHandler}
              required
              className="w-full mt-2 border rounded-xl px-4 py-3 focus:border-[#E22227] outline-none"
            />

          </div>

          <div>

            <label className="font-semibold">
              Usage Limit
            </label>

            <input
              type="number"
              name="usageLimit"
              value={formData.usageLimit}
              onChange={changeHandler}
              required
              className="w-full mt-2 border rounded-xl px-4 py-3 focus:border-[#E22227] outline-none"
            />

          </div>

          <div>

            <label className="font-semibold">
              Minimum Order
            </label>

            <input
              type="number"
              name="minimumOrderAmount"
              value={formData.minimumOrderAmount}
              onChange={changeHandler}
              required
              className="w-full mt-2 border rounded-xl px-4 py-3 focus:border-[#E22227] outline-none"
            />

          </div>

          <div>

            <label className="font-semibold">
              Maximum Discount
            </label>

            <input
              type="number"
              name="maximumDiscount"
              value={formData.maximumDiscount}
              onChange={changeHandler}
              required
              className="w-full mt-2 border rounded-xl px-4 py-3 focus:border-[#E22227] outline-none"
            />

          </div>

        </div>

        <div className="grid md:grid-cols-2 gap-6">

          <div>

            <label className="font-semibold">
              Starting Date
            </label>

            <input
              type="date"
              name="startingDate"
              value={formData.startingDate}
              onChange={changeHandler}
              required
              className="w-full mt-2 border rounded-xl px-4 py-3 focus:border-[#E22227] outline-none"
            />

          </div>

          <div>

            <label className="font-semibold">
              Expiry Date
            </label>

            <input
              type="date"
              name="expiryDate"
              value={formData.expiryDate}
              onChange={changeHandler}
              required
              className="w-full mt-2 border rounded-xl px-4 py-3 focus:border-[#E22227] outline-none"
            />

          </div>

        </div>

        <div className="flex justify-end gap-4">

          <button
            type="button"
            onClick={() => navigate("/admin/coupons")}
            className="px-6 py-3 rounded-xl bg-gray-200 hover:bg-gray-300 font-semibold"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="px-8 py-3 rounded-xl bg-[#E22227] hover:bg-[#C7080C] text-white font-semibold shadow-lg"
          >
            Create Coupon
          </button>

        </div>

      </form>

    </div>
  );
};

export default CouponForm;