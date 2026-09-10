import React, { useContext, useState } from "react";
import { AdminOrderContext } from "../../../context/AdminOrderContext";
import { useNavigate } from "react-router-dom";
import { FaSave, FaEye } from "react-icons/fa";
import { toast } from "react-toastify";

const OrderRow = ({ order }) => {
  const navigate = useNavigate();

  const { updateOrderStatus } =
    useContext(AdminOrderContext);

  const [status, setStatus] = useState(
    order.orderStatus
  );

  if (!order) {
    return (
      <tr>
        <td colSpan="8">Order Not Found</td>
      </tr>
    );
  }

  const saveHandler = async () => {
    try {
      await updateOrderStatus(order._id, {
        orderStatus: status,
      });

      toast.success("Status Updated");
    } catch (err) {
    toast.error(err.response?.data);
      console.log(err.response?.data);
    }
  };

  const allowedStatus = {
    PLACED: [
      "PLACED",
      "PROCESSING",
      "CANCELLED",
    ],

    PROCESSING: [
      "PROCESSING",
      "SHIPPED",
      "CANCELLED",
    ],

    SHIPPED: [
      "SHIPPED",
      "DELIVERED",
    ],

    DELIVERED: ["DELIVERED"],

    CANCELLED: ["CANCELLED"],
  };

  const statusColor = {
    PLACED:
      "bg-yellow-100 text-yellow-700",

    PROCESSING:
      "bg-blue-100 text-blue-700",

    SHIPPED:
      "bg-purple-100 text-purple-700",

    DELIVERED:
      "bg-green-100 text-green-700",

    CANCELLED:
      "bg-red-100 text-red-700",
  };

  return (
    <tr className="border-b hover:bg-gray-50 transition">

      <td className="px-6 py-4 font-semibold">
        #{order._id.slice(-6)}
      </td>

      <td className="px-6 py-4 font-semibold">
        {order.user?.username || "Unknown"}
      </td>

      <td className="px-6 py-4 text-gray-600">
        {order.user?.email || "Unknown"}
      </td>

      <td className="px-6 py-4 font-bold text-[#E22227]">
        ₹{order.totalAmount}
      </td>

      <td className="px-6 py-4">

        <select
          value={status}
          onChange={(e) =>
            setStatus(e.target.value)
          }
          className={`px-3 py-2 rounded-lg font-semibold border outline-none ${statusColor[status]}`}
        >
          {allowedStatus[
            order.orderStatus
          ].map((item) => (
            <option
              key={item}
              value={item}
            >
              {item}
            </option>
          ))}
        </select>

      </td>

      <td className="px-6 py-4">

        <span
          className={`px-3 py-1 rounded-full text-sm font-semibold ${
            order.paymentStatus === "PAID"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {order.paymentStatus}
        </span>

      </td>

      <td className="px-6 py-4 text-gray-600">
        {new Date(
          order.createdAt
        ).toLocaleDateString()}
      </td>

      <td className="px-6 py-4">

        <div className="flex gap-3 justify-center">

          <button
            onClick={saveHandler}
            className="flex items-center gap-2 bg-[#E22227] hover:bg-[#C7080C] text-white px-4 py-2 rounded-lg transition"
          >
            <FaSave />
            Save
          </button>

          <button
            onClick={() =>
              navigate(
                `/admin/orders/${order._id}`
              )
            }
            className="flex items-center gap-2 bg-[#222B31] hover:bg-black text-white px-4 py-2 rounded-lg transition"
          >
            <FaEye />
            View
          </button>

        </div>

      </td>

    </tr>
  );
};

export default OrderRow;