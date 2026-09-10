import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AdminCouponContext } from "../../../context/AdminCouponContext";
import { toast } from "react-toastify";
import Loader from "../../../components/Loader";

const EditCoupon = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const { getCouponById, updateCoupon } =
    useContext(AdminCouponContext);

  const [loading, setLoading] = useState(false);
  const [updating, setUpdating] = useState(false);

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

  const fetchCoupon = async () => {
    try {
      setLoading(true);

      const res = await getCouponById(id);

      const coupon = res.data.coupon;

      setFormData({
        title: coupon.title,
        code: coupon.code,
        description: coupon.description,
        discountType: coupon.discountType,
        discountValue: coupon.discountValue,
        minimumOrderAmount: coupon.minimumOrderAmount,
        maximumDiscount: coupon.maximumDiscount,
        usageLimit: coupon.usageLimit,
        startingDate: coupon.startingDate.slice(0, 10),
        expiryDate: coupon.expiryDate.slice(0, 10),
      });

    } catch (err) {
      toast.error(err.response?.data)
      console.log(err.response?.data);
      navigate("/admin/coupons");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCoupon();
  }, [id]);

  const changeHandler = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      setUpdating(true);

      await updateCoupon(id, formData);

      toast.success("Coupon Updated Successfully");

      navigate("/admin/coupons");
    } catch (err) {
      toast.error(err.response?.data);
      console.log(err.response?.data);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return <Loader/>
  }

  return (
    <div className="max-w-6xl mx-auto">

      <div className="mb-8">

        <h1 className="text-4xl font-bold text-[#222B31]">
          Edit Coupon
        </h1>

        <p className="text-gray-500 mt-2">
          Update coupon information.
        </p>

      </div>

      <form
        onSubmit={submitHandler}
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
              className="w-full mt-2 border rounded-xl px-4 py-3 outline-none focus:border-[#E22227]"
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
              className="w-full mt-2 border rounded-xl px-4 py-3 uppercase outline-none focus:border-[#E22227]"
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
            className="w-full mt-2 border rounded-xl px-4 py-3 resize-none outline-none focus:border-[#E22227]"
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
              className="w-full mt-2 border rounded-xl px-4 py-3 outline-none focus:border-[#E22227]"
            >
              <option value="">
                Select
              </option>

              <option value="PERCENTAGE">
                Percentage
              </option>

              <option value="FIXED">
                Fixed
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
              className="w-full mt-2 border rounded-xl px-4 py-3 outline-none focus:border-[#E22227]"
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
              className="w-full mt-2 border rounded-xl px-4 py-3 outline-none focus:border-[#E22227]"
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
              className="w-full mt-2 border rounded-xl px-4 py-3 outline-none focus:border-[#E22227]"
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
              className="w-full mt-2 border rounded-xl px-4 py-3 outline-none focus:border-[#E22227]"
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
              className="w-full mt-2 border rounded-xl px-4 py-3 outline-none focus:border-[#E22227]"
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
              className="w-full mt-2 border rounded-xl px-4 py-3 outline-none focus:border-[#E22227]"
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
            disabled={updating}
            className="px-8 py-3 rounded-xl bg-[#E22227] hover:bg-[#C7080C] text-white font-semibold shadow-lg"
          >
            {updating
              ? "Updating..."
              : "Update Coupon"}
          </button>

        </div>

      </form>

    </div>
  );
};

export default EditCoupon;