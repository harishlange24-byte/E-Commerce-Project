import React, { useContext } from "react";
import { AdminDashboardContext } from "../../context/AdminDashboardContext";
import {
  FaShoppingCart,
  FaBoxOpen,
  FaUsers,
  
} from "react-icons/fa";
import { FaIndianRupeeSign } from "react-icons/fa6";
import Loader from "../Loader";

const DashbooardCard = () => {
  const { dashboardData, loading } =
    useContext(AdminDashboardContext);

  if (loading || !dashboardData) {
    return <Loader/>
  }

  const cards = [
    {
      title: "Orders",
      value: dashboardData.totalOrders,
      icon: <FaShoppingCart size={34} />,
      bg: "bg-blue-50",
      color: "text-blue-600",
    },

    {
      title: "Products",
      value: dashboardData.totalProducts,
      icon: <FaBoxOpen size={34} />,
      bg: "bg-green-50",
      color: "text-green-600",
    },

    {
      title: "Revenue",
      value: `₹${dashboardData.totalRevenue.toLocaleString()}`,
      icon: <FaIndianRupeeSign size={34} />,
      bg: "bg-red-50",
      color: "text-[#E22227]",
    },

    {
      title: "Users",
      value: dashboardData.totalUsers,
      icon: <FaUsers size={34} />,
      bg: "bg-purple-50",
      color: "text-purple-600",
    },
  ];

  return (
    <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6">

      {cards.map((card) => (

        <div
          key={card.title}
          className="
          bg-white
          rounded-3xl
          shadow-lg
          hover:shadow-2xl
          hover:-translate-y-2
          duration-300
          p-7
          "
        >

          <div
            className={`
            w-16
            h-16
            rounded-2xl
            flex
            items-center
            justify-center
            ${card.bg}
            ${card.color}
            `}
          >
            {card.icon}
          </div>

          <h3 className="text-gray-500 mt-6 font-medium">
            {card.title}
          </h3>

          <h2 className="text-4xl font-black mt-2 text-[#222B31]">
            {card.value}
          </h2>

        </div>

      ))}

    </div>
  );
};

export default DashbooardCard;