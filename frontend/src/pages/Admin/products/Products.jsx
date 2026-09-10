
import React, { useContext, useState } from "react";
import { AdminProductContext } from "../../../context/AdminProductContext";
import { useNavigate } from "react-router-dom";
import {
  FaPlus,
  FaSearch,
  FaEdit,
  FaTrash,
  FaRedo,
} from "react-icons/fa";
import Loader from "../../../components/Loader";

const Products = () => {
  const navigate = useNavigate();

  const {
    products,
    loading,
    deleteProduct,
    searchProducts,
    fetchProducts,
  } = useContext(AdminProductContext);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  if (loading) return <Loader/>

  const searchHandler = async () => {
    await searchProducts({
      search,
      category,
    });
  };

  const resetHandler = async () => {
    setSearch("");
    setCategory("");
    fetchProducts();
  };

  return (
    <div className="space-y-8">

      {/* Heading */}

      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-3xl font-bold text-black">
            Products
          </h1>

          <p className="text-gray-400 mt-1">
            Manage your store products
          </p>

        </div>

        <button
          onClick={() => navigate("/admin/products/add")}
          className="flex items-center gap-2 bg-[#E22227] hover:bg-[#C7080C] text-white px-5 py-3 rounded-lg font-semibold duration-300"
        >
          <FaPlus />
          Add Product
        </button>

      </div>

      {/* Filters */}

      <div className="bg-[#2B353D] rounded-xl p-5 flex flex-wrap gap-4 items-center">

        <div className="relative">

          <FaSearch className="absolute left-3 top-3 text-gray-400" />

          <input
            type="text"
            placeholder="Search Product..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-[#222B31] text-white rounded-lg pl-10 pr-4 py-3 w-72 border border-[#55666E] focus:border-[#E22227] outline-none"
          />

        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="bg-[#222B31] text-white rounded-lg px-4 py-3 border border-[#55666E]"
        >
          <option value="">All Categories</option>
          <option value="T-Shirt">T-Shirt</option>
          <option value="Sweatshirt">Sweatshirt</option>
          <option value="Hoodie">Hoodie</option>
        </select>

        <button
          onClick={searchHandler}
          className="bg-[#E22227] hover:bg-[#C7080C] text-white px-5 py-3 rounded-lg"
        >
          Search
        </button>

        <button
          onClick={resetHandler}
          className="flex items-center gap-2 bg-[#55666E] hover:bg-[#667982] text-white px-5 py-3 rounded-lg"
        >
          <FaRedo />
          Reset
        </button>

      </div>

      {/* Table */}

      <div className="bg-[#2B353D] rounded-xl overflow-hidden shadow-lg">

        <table className="w-full text-left">

          <thead className="bg-[#1B242B] text-gray-300">

            <tr>

              <th className="p-4">Image</th>
              <th className="p-4">Product</th>
              <th className="p-4">Category</th>
              <th className="p-4">Price</th>
              <th className="p-4">Actions</th>

            </tr>

          </thead>

          <tbody>

            {products.map((product) => (

              <tr
                key={product._id}
                className="border-t border-[#3d474f] hover:bg-[#313B43] duration-200"
              >

                <td className="p-4">

                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-16 h-16 rounded-lg object-cover"
                  />

                </td>

                <td className="p-4 font-semibold text-white">
                  {product.title}
                </td>

                <td className="p-4 text-gray-300">
                  {product.category}
                </td>

                <td className="p-4 text-[#E22227] font-bold">
                  ₹{product.price}
                </td>

                <td className="p-4">

                  <div className="flex gap-3">

                    <button
                      onClick={() =>
                        navigate(`/admin/products/edit/${product._id}`)
                      }
                      className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg"
                    >
                      <FaEdit />
                    </button>

                    <button
                      onClick={() => deleteProduct(product._id)}
                      className="bg-red-600 hover:bg-red-700 text-white p-3 rounded-lg"
                    >
                      <FaTrash />
                    </button>

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default Products;