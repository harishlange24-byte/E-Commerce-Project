import React, { useContext } from "react";
import { AdminDashboardContext } from "../../context/AdminDashboardContext";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import Loader from "../Loader";

const fakeRevenue = [
  { month: "Jan", revenue: 12000 },
  { month: "Feb", revenue: 18000 },
  { month: "Mar", revenue: 15000 },
  { month: "Apr", revenue: 25000 },
  { month: "May", revenue: 22000 },
  { month: "Jun", revenue: 32000 },
  { month: "Jul", revenue: 28000 },
  { month: "Aug", revenue: 36000 },
  { month: "Sep", revenue: 42000 },
  { month: "Oct", revenue: 38000 },
  { month: "Nov", revenue: 50000 },
  { month: "Dec", revenue: 61000 },
];

const RevenueChart = ({ data }) => {
  const { monthlyRevenueData, loading } =
    useContext(AdminDashboardContext);

  if (loading) {
    return <Loader/>
  }

  const chartData =
    data && data.length > 0 ? data : fakeRevenue;

  return (
    <div className="bg-white rounded-3xl shadow-xl p-8">

      <div className="flex items-center justify-between mb-8">

        <div>

          <h2 className="text-3xl font-black text-[#222B31]">
            Revenue Overview
          </h2>

          <p className="text-gray-500 mt-2">
            Monthly Sales Performance
          </p>

        </div>

        <div className="bg-[#E22227] text-white px-5 py-2 rounded-full font-semibold">
          2026
        </div>

      </div>

      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={chartData}>

          <CartesianGrid
            strokeDasharray="4 4"
            stroke="#E5E7EB"
          />

          <XAxis
            dataKey="month"
            tick={{ fill: "#6B7280" }}
          />

          <YAxis
            tick={{ fill: "#6B7280" }}
          />

          <Tooltip
            contentStyle={{
              borderRadius: "15px",
              border: "none",
              boxShadow: "0 10px 30px rgba(0,0,0,.15)",
            }}
          />

          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#E22227"
            strokeWidth={4}
            dot={{
              r: 6,
              fill: "#E22227",
            }}
            activeDot={{
              r: 9,
            }}
          />

        </LineChart>
      </ResponsiveContainer>

    </div>
  );
};

export default RevenueChart;