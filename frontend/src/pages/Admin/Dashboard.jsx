import React, { useContext } from "react";
import DashboardCard from "../../components/admin/DashbooardCard";
import RecentOrdersTable from "../../components/admin/RecentOrdersTable";
import TopSellingProductTable from "../../components/admin/TopSellingProductTable";
import RevenueChart from "../../components/admin/RevenueChart";
import LowStockTable from "../../components/admin/LowStockTable";
import { AdminDashboardContext } from "../../context/AdminDashboardContext";

const Dashboard = () => {
  const { monthlyRevenueData } = useContext(AdminDashboardContext);

  return (
    <div className="min-h-screen bg-[#f8f8f8] p-8">

      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-black text-[#222B31]">
            Dashboard
          </h1>

          <p className="text-gray-500 mt-2">
            Welcome back Admin 👋
          </p>
        </div>

        <div className="bg-[#E22227] text-white px-6 py-3 rounded-xl shadow-lg">
          Admin Panel
        </div>
      </div>

      {/* Stats */}
      <DashboardCard />

      {/* Revenue */}
      <div className="mt-10 bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-2xl font-bold mb-5">
          Revenue Analytics
        </h2>

        <RevenueChart
          data={monthlyRevenueData?.monthlyRevenue}
        />
      </div>

      {/* Tables */}
      <div className="grid lg:grid-cols-2 gap-8 mt-10">

        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-xl font-bold mb-5">
            Recent Orders
          </h2>

          <RecentOrdersTable />
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-xl font-bold mb-5">
            Top Selling Products
          </h2>

          <TopSellingProductTable />
        </div>



      </div>

      {/* Low Stock */}
      <div className="mt-10 bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-xl font-bold mb-5 text-[#E22227]">
          Low Stock Alert
        </h2>

        <LowStockTable />
      </div>

    </div>
  );
};

export default Dashboard;