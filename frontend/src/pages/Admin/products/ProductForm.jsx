import React, { useContext, useState } from "react";
import { AdminProductContext } from "../../../context/AdminProductContext";
import { useNavigate } from "react-router-dom";
import { FaBoxOpen } from "react-icons/fa";
import { toast } from "react-toastify";

const ProductForm = ({ image, imageFileId }) => {
  const navigate = useNavigate();

  const { addProduct } = useContext(AdminProductContext);

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    stock: "",
    category: "",
  });

  const changeHandler = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const formHandler = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      if (!formData.title.trim()) return alert("Title Required");

      if (!formData.description.trim())
        return alert("Description Required");

      if (!formData.category)
        return alert("Select Category");

      if (Number(formData.price) <= 0)
        return alert("Invalid Price");

      if (Number(formData.stock) <= 0)
        return alert("Invalid Stock");

      if (!image || !imageFileId)
        return alert("Upload Image First");

      await addProduct({
        ...formData,
        image,
        imageFileId,
      });
      toast.success("Product Added Successfully")
      navigate("/admin/products");

    } catch (err) {
        toast.error(err.response?.data?.message)
      console.log(err.response?.data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={formHandler}
      className="grid lg:grid-cols-2 gap-10"
    >

      {/* Left */}

      <div>

        <div className="bg-[#222B31] rounded-2xl p-6 border border-[#3A454D]">

          <img
            src={image}
            alt=""
            className="rounded-xl w-full h-[450px] object-cover"
          />

        </div>

      </div>

      {/* Right */}

      <div className="space-y-6">

        <div>

          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            <FaBoxOpen className="text-[#E22227]" />
            Product Details
          </h2>

          <p className="text-gray-400 mt-1">
            Fill product information carefully.
          </p>

        </div>

        <div>

          <label className="text-gray-300 block mb-2">
            Product Title
          </label>

          <input
            name="title"
            value={formData.title}
            onChange={changeHandler}
            placeholder="Premium Hoodie"
            className="w-full bg-[#222B31] border border-[#55666E] rounded-xl px-4 py-3 text-white focus:border-[#E22227] outline-none"
          />

        </div>

        <div>

          <label className="text-gray-300 block mb-2">
            Description
          </label>

          <textarea
            rows={6}
            name="description"
            value={formData.description}
            onChange={changeHandler}
            placeholder="Write product description..."
            className="w-full bg-[#222B31] border border-[#55666E] rounded-xl px-4 py-3 text-white resize-none focus:border-[#E22227] outline-none"
          />

        </div>

        <div className="grid grid-cols-2 gap-5">

          <div>

            <label className="text-gray-300 block mb-2">
              Price
            </label>

            <input
              type="number"
              min={0}
              name="price"
              value={formData.price}
              onChange={changeHandler}
              className="w-full bg-[#222B31] border border-[#55666E] rounded-xl px-4 py-3 text-white"
            />

          </div>

          <div>

            <label className="text-gray-300 block mb-2">
              Stock
            </label>

            <input
              type="number"
              min={0}
              name="stock"
              value={formData.stock}
              onChange={changeHandler}
              className="w-full bg-[#222B31] border border-[#55666E] rounded-xl px-4 py-3 text-white"
            />

          </div>

        </div>

        <div>

          <label className="text-gray-300 block mb-2">
            Category
          </label>

          <select
            name="category"
            value={formData.category}
            onChange={changeHandler}
            className="w-full bg-[#222B31] border border-[#55666E] rounded-xl px-4 py-3 text-white"
          >
            <option value="">Select Category</option>
            <option value="T-Shirt">T-Shirt</option>
            <option value="Shirt">Shirt</option>
            <option value="Sweatshirt">Sweatshirt</option>
            <option value="Hoodie">Hoodie</option>
            <option value="Jeans">Jeans</option>
          </select>

        </div>

        <button
          disabled={loading}
          className="w-full bg-[#E22227] hover:bg-[#C7080C] py-4 rounded-xl font-bold text-white text-lg duration-300 disabled:opacity-60"
        >
          {loading ? "Creating Product..." : "Create Product"}
        </button>

      </div>

    </form>
  );
};

export default ProductForm;