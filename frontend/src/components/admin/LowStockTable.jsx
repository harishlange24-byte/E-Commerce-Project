import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AdminDashboardContext } from "../../context/AdminDashboardContext";
import Loader from "../Loader";

const LowStockTable = () => {
  const navigate = useNavigate();

  const { getLowStockProductData, loading } =
    useContext(AdminDashboardContext);

  if (loading) {
    return <Loader/>
  }

  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow-lg">

      <div className="px-8 py-6 border-b">

        <h2 className="text-2xl font-black text-[#222B31]">
          Low Stock Products
        </h2>

        <p className="text-gray-500 mt-1">
          Products that need restocking
        </p>

      </div>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead className="bg-[#222B31] text-white">

            <tr>

              <th className="px-6 py-4 text-left">
                Product
              </th>

              <th className="px-6 py-4 text-left">
                Title
              </th>

              <th className="px-6 py-4 text-left">
                Category
              </th>

              <th className="px-6 py-4 text-left">
                Price
              </th>

              <th className="px-6 py-4 text-center">
                Stock
              </th>

              <th className="px-6 py-4 text-center">
                Action
              </th>

            </tr>

          </thead>

          <tbody>

            {getLowStockProductData.map((item) => (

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

                  <span
                    className={`
                      inline-flex
                      items-center
                      justify-center
                      px-4
                      py-2
                      rounded-xl
                      font-bold

                      ${
                        item.stock <= 5
                          ? "bg-red-100 text-red-700"
                          : item.stock <= 10
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-green-100 text-green-700"
                      }
                    `}
                  >
                    {item.stock}
                  </span>

                </td>

                <td className="px-6 py-5 text-center">

                  <button
                    onClick={() =>
                      navigate(`/admin/products/edit/${item._id}`)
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
                    Edit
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

export default LowStockTable;