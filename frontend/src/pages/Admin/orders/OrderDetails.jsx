import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { AdminOrderContext } from "../../../context/AdminOrderContext";
import { toast } from "react-toastify";
import Loader from "../../../components/Loader";

const OrderDetails = () => {
  const { id } = useParams();

  const { getOrderDetailByAdminThroughId } =
    useContext(AdminOrderContext);

  const [loading, setLoading] = useState(false);
  const [order, setOrder] = useState(null);

  const orderDetail = async () => {
    try {
      setLoading(true);

      const res =
        await getOrderDetailByAdminThroughId(id);

      setOrder(res.data.order);
    } catch (err) {
        toast.error(err.response?.data);
      console.log(err.response?.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    orderDetail();
  }, [id]);

  if (loading)
    return <Loader/>

  if (!order)
    return (
      <div className="text-center py-20 text-xl font-semibold">
        Order Not Found
      </div>
    );

  return (
    <div className="space-y-8">

      <div>

        <h1 className="text-4xl font-bold text-[#222B31]">
          Order Details
        </h1>

        <p className="text-gray-500 mt-2">
          Complete information about customer order.
        </p>

      </div>

      {/* Top */}

      <div className="grid lg:grid-cols-2 gap-6">

        <div className="bg-white rounded-2xl shadow-lg p-6">

          <h2 className="font-bold text-2xl mb-5">
            Order Information
          </h2>

          <div className="space-y-3">

            <p>
              <strong>ID :</strong>{" "}
              {order._id}
            </p>

            <p>
              <strong>Status :</strong>

              <span className="ml-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm">
                {order.orderStatus}
              </span>

            </p>

            <p>
              <strong>Payment :</strong>{" "}
              {order.paymentMethod}
            </p>

            <p>
              <strong>Payment Status :</strong>

              <span
                className={`ml-2 px-3 py-1 rounded-full text-sm ${
                  order.paymentStatus === "PAID"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {order.paymentStatus}
              </span>

            </p>

            <p>
              <strong>Created :</strong>{" "}
              {new Date(
                order.createdAt
              ).toLocaleString()}
            </p>

            <p>
              <strong>Updated :</strong>{" "}
              {new Date(
                order.updatedAt
              ).toLocaleString()}
            </p>

          </div>

        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">

          <h2 className="font-bold text-2xl mb-5">
            Customer
          </h2>

          <div className="space-y-3">

            <p>
              <strong>Name :</strong>{" "}
              {order?.user?.username}
            </p>

            <p>
              <strong>Email :</strong>{" "}
              {order?.user?.email}
            </p>

          </div>

          <hr className="my-6" />

          <h2 className="font-bold text-2xl mb-5">
            Shipping Address
          </h2>

          <div className="space-y-2">

            <p>
              {order?.shippingAddress?.fullName}
            </p>

            <p>
              {order?.shippingAddress?.phone}
            </p>

            <p>
              {order?.shippingAddress?.addressLine1}
            </p>

            {order.shippingAddress?.addressLine2 && (
              <p>
                {
                  order.shippingAddress
                    .addressLine2
                }
              </p>
            )}

            <p>
              {order.shippingAddress?.city},{" "}
              {order.shippingAddress?.state}
            </p>

            <p>
              {
                order.shippingAddress?.country
              }{" "}
              -{" "}
              {
                order.shippingAddress
                  ?.pincode
              }
            </p>

          </div>

        </div>

      </div>

      {/* Products */}

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

        <div className="px-6 py-5 border-b">

          <h2 className="text-2xl font-bold">
            Ordered Products
          </h2>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-[#222B31] text-white">

              <tr>

                <th className="px-5 py-4">
                  Image
                </th>

                <th>Product</th>

                <th>Category</th>

                <th>Price</th>

                <th>Qty</th>

                <th>Subtotal</th>

              </tr>

            </thead>

            <tbody>

              {order.items.map((item) => (

                <tr
                  key={item._id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="px-5 py-4">

                    <img
                      src={item.product.image}
                      className="w-20 h-20 rounded-xl object-cover"
                      alt=""
                    />

                  </td>

                  <td className="font-semibold">
                    {item.product.title}
                  </td>

                  <td>
                    {item.product.category}
                  </td>

                  <td>
                    ₹{item.price}
                  </td>

                  <td>
                    {item.quantity}
                  </td>

                  <td className="font-bold text-[#E22227]">
                    ₹
                    {item.price *
                      item.quantity}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

      {/* Summary */}

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white rounded-2xl shadow-lg p-6 text-center">

          <h3 className="text-gray-500">
            Products
          </h3>

          <p className="text-4xl font-bold mt-3">
            {order.items.length}
          </p>

        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 text-center">

          <h3 className="text-gray-500">
            Quantity
          </h3>

          <p className="text-4xl font-bold mt-3">

            {order.items.reduce(
              (t, i) => t + i.quantity,
              0
            )}

          </p>

        </div>

        <div className="bg-gradient-to-r from-[#E22227] to-[#C7080C] rounded-2xl shadow-lg p-6 text-center text-white">

          <h3>Total Revenue</h3>

          <p className="text-5xl font-bold mt-3">
            ₹{order.totalAmount}
          </p>

        </div>

      </div>

    </div>
  );
};

export default OrderDetails;