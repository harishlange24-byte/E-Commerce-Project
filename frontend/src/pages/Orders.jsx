import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { OrderContext } from "../context/OrderContext";
import OrderCard from "../components/OrderCard";
import { FaBoxOpen } from "react-icons/fa";
import Loader from "../components/Loader";

const Orders = () => {
  const navigate = useNavigate();
  const { orders, loading } = useContext(OrderContext);

  if (loading) {
    return <Loader />;
  }

  if (!orders || (orders?.length || 0) === 0) {
    return (
      <div className="min-h-screen bg-[#F8F8F8] flex items-center justify-center px-5">
        <div className="bg-white rounded-3xl shadow-xl p-12 text-center max-w-lg w-full border border-gray-100">
          <div className="w-24 h-24 rounded-full bg-[#E22227]/10 flex items-center justify-center mx-auto mb-6">
            <FaBoxOpen size={45} className="text-[#E22227]" />
          </div>

          <h1 className="text-3xl font-bold text-[#222B31] mb-3">
            No Orders Yet
          </h1>

          <p className="text-gray-500 mb-8">
            Looks like you haven't purchased anything. Start shopping and your
            orders will appear here.
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={() => navigate("/")}
              className="px-8 py-3 rounded-full bg-[#E22227] text-white font-semibold hover:bg-[#C7080C] transition duration-300 shadow-lg"
            >
              Start Shopping
            </button>
            <button
              onClick={() => navigate("/cart")}
              className="px-8 py-3 rounded-full border-2 border-[#222B31] text-[#222B31] font-semibold hover:bg-[#222B31] hover:text-white transition duration-300"
            >
              Go to Cart
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F8F8]">
      <section className="bg-[#222B31] text-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <p className="uppercase tracking-[5px] text-[#E22227] text-sm font-semibold">
            Purchase History
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold mt-3">My Orders</h1>
          <p className="text-gray-300 mt-4 text-lg">
            {orders?.length || 0} Order(s) Found — newest first
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-6 py-10 sm:py-12">
        <div className="mb-6 rounded-2xl bg-white shadow-md p-5 border border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="text-gray-600">
            Tip: You can cancel orders that are still being processed.
          </p>
          <button
            onClick={() => navigate("/")}
            className="px-5 py-2.5 rounded-full border-2 border-[#222B31] text-[#222B31] font-semibold hover:bg-[#222B31] hover:text-white transition w-fit"
          >
            Continue Shopping
          </button>
        </div>

        <div className="space-y-6 sm:space-y-8">
          {(orders ?? []).map((order) => (
            <OrderCard key={order._id} order={order} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Orders;
