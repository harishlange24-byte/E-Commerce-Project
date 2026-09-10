import React, { useContext, useEffect, useState } from "react";
import { AdminOrderContext } from "../../../context/AdminOrderContext";
import OrderRow from "./OrderRow";
import { FaSearch } from "react-icons/fa";
import { MdRefresh } from "react-icons/md";
import Loader from "../../../components/Loader";

const Orders = () => {
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");

  const { orders, loading, fetchOrders } =
    useContext(AdminOrderContext);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchOrders({
        search,
        status,
      });
    }, 500);

    return () => clearTimeout(timer);
  }, [search, status]);

  const resetHandler = () => {
    setSearch("");
    setStatus("");
  };

  if (loading && orders.length === 0) {
    return<Loader/>
  }

  return (
    <div className="space-y-8">

      {/* Header */}

      <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-5">

        <div>

          <h1 className="text-3xl font-bold text-[#222B31]">
            Orders
          </h1>

          <p className="text-gray-500 mt-1">
            Manage all customer orders.
          </p>

        </div>

      </div>

      {/* Search */}

      <div className="bg-white rounded-2xl shadow-lg p-6">

        <div className="flex flex-col lg:flex-row gap-4">

          <div className="relative flex-1">

            <FaSearch className="absolute top-4 left-4 text-gray-400" />

            <input
              type="text"
              value={search}
              placeholder="Search by customer or order..."
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border rounded-xl pl-12 pr-4 py-3 focus:ring-2 focus:ring-[#E22227] outline-none"
            />

          </div>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="border rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#E22227] outline-none"
          >
            <option value="">All Status</option>
            <option value="PLACED">Placed</option>
            <option value="PROCESSING">Processing</option>
            <option value="SHIPPED">Shipped</option>
            <option value="DELIVERED">Delivered</option>
            <option value="CANCELLED">Cancelled</option>
          </select>

          <button
            onClick={resetHandler}
            className="flex items-center justify-center gap-2 bg-[#222B31] hover:bg-[#111827] text-white rounded-xl px-6 py-3 transition"
          >
            <MdRefresh />
            Reset
          </button>

        </div>

      </div>

      {/* Table */}

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-[#222B31] text-white">

              <tr className="text-left">

                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Email</th>
                <th className="px-6 py-4">Total</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Payment</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4 text-center">
                  Action
                </th>

              </tr>

            </thead>

            <tbody>

              {orders.length === 0 ? (
                <tr>
                  <td
                    colSpan="8"
                    className="text-center py-16 text-gray-500"
                  >
                    No Orders Found
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <OrderRow
                    key={order._id}
                    order={order}
                  />
                ))
              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default Orders;