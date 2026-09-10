import React, { useContext } from "react";
import { AdminCouponContext } from "../../../context/AdminCouponContext";
import { useNavigate } from "react-router-dom";
import { FaEdit, FaTrash } from "react-icons/fa";
import { toast } from "react-toastify";

const CouponRow = ({ coupon }) => {
  const navigate = useNavigate();

  const { deleteCoupon } = useContext(
    AdminCouponContext
  );

  const deleteHandler = async (id) => {
    try {
      await deleteCoupon(id);
      toast.success("Coupon Deleted Successfully");
    } catch (err) {
      console.log(err.response?.data);
      toast(err.response?.data?.message);
    }
  };

  return (
    <tr className="border-b hover:bg-gray-50 transition">

      <td className="px-5 py-4 font-semibold">
        {coupon.title}
      </td>

      <td>
        <span className="bg-gray-100 px-3 py-1 rounded-lg font-mono">
          {coupon.code}
        </span>
      </td>

      <td>

        <span
          className={`px-3 py-1 rounded-full text-sm font-semibold ${
            coupon.discountType === "PERCENTAGE"
              ? "bg-blue-100 text-blue-700"
              : "bg-purple-100 text-purple-700"
          }`}
        >
          {coupon.discountType}
        </span>

      </td>

      <td className="font-bold text-[#E22227]">

        {coupon.discountType === "PERCENTAGE"
          ? `${coupon.discountValue}%`
          : `₹${coupon.discountValue}`}

      </td>

      <td>₹{coupon.minimumOrderAmount}</td>

      <td>₹{coupon.maximumDiscount}</td>

      <td>{coupon.usedCount}</td>

      <td>{coupon.usageLimit}</td>

      <td>

        {coupon.isActive ? (
          <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-semibold">
            Active
          </span>
        ) : (
          <span className="px-3 py-1 rounded-full bg-red-100 text-red-700 text-sm font-semibold">
            Inactive
          </span>
        )}

      </td>

      <td>
        {new Date(
          coupon.startingDate
        ).toLocaleDateString()}
      </td>

      <td>
        {new Date(
          coupon.expiryDate
        ).toLocaleDateString()}
      </td>

      <td>

        <div className="flex gap-2 justify-center">

          <button
            onClick={() =>
              navigate(
                `/admin/coupons/edit/${coupon._id}`
              )
            }
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg transition"
          >
            <FaEdit />
            Edit
          </button>

          <button
            onClick={() =>
              deleteHandler(coupon._id)
            }
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg transition"
          >
            <FaTrash />
            Delete
          </button>

        </div>

      </td>

    </tr>
  );
};

export default CouponRow;