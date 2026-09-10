import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { OrderContext } from "../context/OrderContext";
import ConfirmModal from "./ConfirmModal";
import { toast } from "react-toastify";

const priceFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const cancellableStatuses = ["PENDING", "PLACED", "PROCESSING"];

const OrderCard = ({ order }) => {
  const navigate = useNavigate();
  const { cancelOrder } = useContext(OrderContext);
  const [showCancelModal, setShowCancelModal] = useState(false);

  const orderHandle = () => {
    navigate(`/orders/${order._id}`);
  };

  const cancelHandle = () => {
    setShowCancelModal(true);
  };

  const confirmCancel = async () => {
    try {
      await cancelOrder(order._id);
      toast.success("Order cancelled successfully!");
      setShowCancelModal(false);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to cancel order");
    }
  };

  const status = order?.orderStatus;
  let statusClass = "bg-gray-100 text-gray-700";
  if (status === "CANCELLED") statusClass = "bg-red-100 text-red-700";
  else if (status === "DELIVERED") statusClass = "bg-green-100 text-green-700";
  else if (status === "PLACED" || status === "PROCESSING" || status === "PENDING") statusClass = "bg-amber-100 text-amber-700";
  else if (status === "SHIPPED") statusClass = "bg-blue-100 text-blue-700";

  return (
    <>
      <article className="bg-white rounded-2xl shadow-xl p-5 border border-gray-100">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.16em] text-[#E22227]">
              Order
            </p>
            <h2 className="mt-1 break-all text-lg font-black">{order?._id}</h2>
            <p className="mt-2 font-bold text-gray-500">
              {new Date(order?.createdAt).toLocaleDateString()}
            </p>
          </div>

          <span className={`w-fit rounded-full px-3 py-1 text-sm font-black ${statusClass}`}>
            {status}
          </span>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="text-sm font-bold text-gray-500">Amount</p>
            <p className="font-black text-[#E22227] text-xl">
              {priceFormatter.format(Number(order?.totalAmount || 0))}
            </p>
          </div>
          <div>
            <p className="text-sm font-bold text-gray-500">Payment</p>
            <p className="text-lg font-black">{order?.paymentMethod}</p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={orderHandle}
            className="px-6 py-3 rounded-full border-2 border-[#222B31] text-[#222B31] font-semibold hover:bg-[#222B31] hover:text-white transition duration-300"
          >
            View Details
          </button>
          {cancellableStatuses.includes(status) && (
            <button
              type="button"
              onClick={cancelHandle}
              className="px-5 py-2.5 rounded-full bg-red-600 text-white font-semibold hover:bg-red-700 transition duration-300"
            >
              Cancel Order
            </button>
          )}
        </div>
      </article>

      <ConfirmModal
        open={showCancelModal}
        title="Cancel Order"
        message="Are you sure you want to cancel this order? This action cannot be undone."
        onCancel={() => setShowCancelModal(false)}
        onConfirm={confirmCancel}
        confirmText="Cancel Order"
      />
    </>
  );
};

export default OrderCard;
