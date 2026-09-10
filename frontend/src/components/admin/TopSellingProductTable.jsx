import React, { useContext } from "react";
import { AdminDashboardContext } from "../../context/AdminDashboardContext";
import Loader from "../Loader";

const TopSellingProductTable = () => {
  const { topSellingProductData, loading } =
    useContext(AdminDashboardContext);

  if (loading) {
    return <Loader/>
  }

  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow-lg">

      <div className="px-8 py-6 border-b">

        <h2 className="text-2xl font-black text-[#222B31]">
          Top Selling Products
        </h2>

        <p className="text-gray-500 mt-1">
          Best performing products
        </p>

      </div>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead className="bg-[#222B31] text-white">

            <tr>

              <th className="px-6 py-4 text-left">Product</th>

              <th className="px-6 py-4 text-left">Title</th>

              <th className="px-6 py-4 text-left">Category</th>

              <th className="px-6 py-4 text-left">Price</th>

              <th className="px-6 py-4 text-center">
                Units Sold
              </th>

            </tr>

          </thead>

          <tbody>

            {topSellingProductData.map((item) => (

              <tr
                key={item._id}
                className="border-b hover:bg-gray-50 duration-200"
              >

                <td className="px-6 py-5">

                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-16 rounded-xl object-cover border"
                  />

                </td>

                <td className="px-6 py-5 font-semibold text-[#222B31]">
                  {item.title}
                </td>

                <td className="px-6 py-5">

                  <span className="px-3 py-1 rounded-full bg-gray-100 text-sm font-medium">
                    {item.category}
                  </span>

                </td>

                <td className="px-6 py-5 font-bold text-[#E22227]">
                  ₹{item.price}
                </td>

                <td className="px-6 py-5 text-center">

                  <span className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-green-100 text-green-700 font-bold">
                    {item.totalSold}
                  </span>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default TopSellingProductTable;