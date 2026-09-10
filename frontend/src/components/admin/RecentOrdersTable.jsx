import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AdminDashboardContext } from "../../context/AdminDashboardContext";
import Loader from "../Loader";

const RecentOrdersTable = () => {
  const navigate = useNavigate();

  const { recentOrdersData, loading } =
    useContext(AdminDashboardContext);

  if (loading) {
    return <Loader/>
  }

  return (
    <div className="overflow-hidden rounded-3xl shadow-lg bg-white">

      <div className="px-8 py-6 border-b">

        <h2 className="text-2xl font-black text-[#222B31]">
          Recent Orders
        </h2>

        <p className="text-gray-500 mt-1">
          Latest customer purchases
        </p>

      </div>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead className="bg-[#222B31] text-white">

            <tr>

              <th className="px-6 py-4 text-left">Order ID</th>
              <th className="px-6 py-4 text-left">Customer</th>
              <th className="px-6 py-4 text-left">Total</th>
              <th className="px-6 py-4 text-left">Order</th>
              <th className="px-6 py-4 text-left">Payment</th>
              <th className="px-6 py-4 text-left">Date</th>
              <th className="px-6 py-4 text-center">Action</th>

            </tr>

          </thead>

          <tbody>

            {recentOrdersData.map((order) => (

              <tr
                key={order._id}
                className="border-b hover:bg-gray-50 duration-200"
              >

                <td className="px-6 py-5 font-semibold">
                  #{order._id.slice(-6)}
                </td>

                <td className="px-6 py-5">
                  {order.user?.email || "Unknown"}
                </td>

                <td className="px-6 py-5 font-bold text-[#E22227]">
                  ₹{order.totalAmount}
                </td>

                <td className="px-6 py-5">

                  <span
                    className={`
                    px-3
                    py-1
                    rounded-full
                    text-xs
                    font-bold

                    ${
                      order.orderStatus === "PLACED"
                        ? "bg-yellow-100 text-yellow-700"
                        : order.orderStatus === "SHIPPED"
                        ? "bg-blue-100 text-blue-700"
                        : order.orderStatus === "DELIVERED"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }
                    `}
                  >
                    {order.orderStatus}
                  </span>

                </td>

                <td className="px-6 py-5">

                  <span
                    className={`
                    px-3
                    py-1
                    rounded-full
                    text-xs
                    font-bold

                    ${
                      order.paymentStatus === "PAID"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }
                    `}
                  >
                    {order.paymentStatus}
                  </span>

                </td>

                <td className="px-6 py-5 text-gray-500">
                  {new Date(order.createdAt).toLocaleDateString()}
                </td>

                <td className="px-6 py-5 text-center">

                  <button
                    onClick={() =>
                      navigate(`/admin/orders/${order._id}`)
                    }
                    className="
                    bg-[#E22227]
                    hover:bg-[#C7080C]
                    text-white
                    px-5
                    py-2
                    rounded-xl
                    duration-300
                    "
                  >
                    View
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default RecentOrdersTable;