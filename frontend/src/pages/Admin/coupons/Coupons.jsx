import React, { useContext, useEffect, useState } from "react";
import { AdminCouponContext } from "../../../context/AdminCouponContext";
import CouponRow from "./CouponRow";
import { useNavigate } from "react-router-dom";
import { FaPlus, FaRedo, FaSearch } from "react-icons/fa";

const Coupons = () => {
  const navigate = useNavigate();

  const {
    loading,
    coupons,
    searchCoupons,
    getAllCoupons,
  } = useContext(AdminCouponContext);

  const [search, setSearch] = useState("");
  const [type, setType] = useState("");

  useEffect(() => {
    searchCoupons({
      search,
      type,
    });
  }, [search, type]);

  const resetHandler = () => {
    setSearch("");
    setType("");
    getAllCoupons();
  };

  return (
    <div className="space-y-8">

      <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-6">

        <div>
          <h1 className="text-4xl font-bold text-[#222B31]">
            Coupons
          </h1>

          <p className="text-gray-500 mt-2">
            Manage discount coupons for customers.
          </p>
        </div>

        <button
          onClick={() => navigate("/admin/coupons/add")}
          className="flex items-center gap-2 bg-[#E22227] hover:bg-[#C7080C] text-white px-6 py-3 rounded-xl shadow-lg"
        >
          <FaPlus />
          Create Coupon
        </button>

      </div>

      {/* Search */}

      <div className="bg-white rounded-2xl shadow-lg p-6">

        <div className="grid lg:grid-cols-4 gap-4">

          <div className="relative">

            <FaSearch className="absolute left-4 top-4 text-gray-400" />

            <input
              type="text"
              placeholder="Search Coupon..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="w-full pl-11 pr-4 py-3 border rounded-xl outline-none focus:border-[#E22227]"
            />

          </div>

          <select
            value={type}
            onChange={(e) =>
              setType(e.target.value)
            }
            className="border rounded-xl px-4 py-3 outline-none focus:border-[#E22227]"
          >
            <option value="">All Types</option>

            <option value="PERCENTAGE">
              Percentage
            </option>

            <option value="FIXED">
              Fixed
            </option>

          </select>

          <button
            onClick={resetHandler}
            className="flex justify-center items-center gap-2 bg-[#222B31] hover:bg-black text-white rounded-xl"
          >
            <FaRedo />
            Reset
          </button>

        </div>

      </div>

      {/* Table */}

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-[#222B31] text-white">

              <tr>

                <th className="px-5 py-4">
                  Title
                </th>

                <th>Code</th>

                <th>Type</th>

                <th>Discount</th>

                <th>Min Order</th>

                <th>Max Discount</th>

                <th>Used</th>

                <th>Limit</th>

                <th>Status</th>

                <th>Start</th>

                <th>Expiry</th>

                <th>Action</th>

              </tr>

            </thead>

            <tbody>

              {loading ? (

                <tr>

                  <td
                    colSpan={12}
                    className="text-center py-10 font-semibold"
                  >
                    Loading...
                  </td>

                </tr>

              ) : coupons.length === 0 ? (

                <tr>

                  <td
                    colSpan={12}
                    className="text-center py-10 text-gray-500"
                  >
                    No Coupons Found
                  </td>

                </tr>

              ) : (

                coupons.map((coupon) => (
                  <CouponRow
                    key={coupon._id}
                    coupon={coupon}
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

export default Coupons;