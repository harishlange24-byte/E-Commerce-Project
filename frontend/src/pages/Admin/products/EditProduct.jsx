import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getProductById } from "../../../services/product.service";
import { AdminProductContext } from "../../../context/AdminProductContext";
import { toast } from "react-toastify";
import Loader from "../../../components/Loader";

function EditProduct() {
  const navigate = useNavigate();
  const { id } = useParams();

  const { updateProduct } = useContext(AdminProductContext);

  const [loading, setLoading] = useState(false);
  const [updating, setUpdating] = useState(false);

  const [image, setImage] = useState("");
  const [imageFileId, setImageFileId] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    stock: "",
    category: "",
  });

  const fetchProduct = async () => {
    try {
      setLoading(true);

      const res = await getProductById(id);

      const product = res.data.product;

      setFormData({
        title: product.title,
        description: product.description,
        price: product.price,
        stock: product.stock,
        category: product.category,
      });

      setImage(product.image);
      setImageFileId(product.imageFileId);
    } catch (err) {
      console.log(err.response?.data);
      toast.error(err.response?.data?.message)
      navigate("/admin/products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const changeHandler = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const formHandler = async (e) => {
    e.preventDefault();

    try {
      setUpdating(true);

      if (!formData.title.trim()) {
        alert("Title Required");
        return;
      }

      if (!formData.description.trim()) {
        alert("Description Required");
        return;
      }

      if (Number(formData.price) <= 0) {
        alert("Price must be greater than 0");
        return;
      }

      if (Number(formData.stock) < 0) {
        alert("Invalid Stock");
        return;
      }

      if (!image || !imageFileId) {
        alert("Image Missing");
        return;
      }

      const updatedProduct = {
        ...formData,
        image,
        imageFileId,
      };

      const res = await updateProduct(id, updatedProduct);

      toast.success(res.data.message);

      navigate("/admin/products");
    } catch (err) {
      console.log(err.response?.data);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return <Loader/>
  }

  return (
    <div className="p-8 bg-[#F7F7F7] min-h-screen">

      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">

        <div className="bg-[#222B31] px-8 py-5">
          <h1 className="text-3xl font-bold text-white">
            Edit Product
          </h1>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 p-8">

          {/* Image */}

          <div className="flex justify-center">

            <div className="w-full max-w-md">

              <img
                src={image}
                alt="Product"
                className="rounded-2xl shadow-lg border h-[450px] w-full object-cover"
              />

              <p className="text-center mt-4 font-semibold text-gray-500">
                Current Product Image
              </p>

            </div>

          </div>

          {/* Form */}

          <form
            onSubmit={formHandler}
            className="space-y-6"
          >

            <div>

              <label className="font-semibold">
                Product Title
              </label>

              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={changeHandler}
                className="w-full mt-2 border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#E22227] outline-none"
              />

            </div>

            <div>

              <label className="font-semibold">
                Description
              </label>

              <textarea
                rows="5"
                name="description"
                value={formData.description}
                onChange={changeHandler}
                className="w-full mt-2 border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#E22227] outline-none"
              />

            </div>

            <div className="grid grid-cols-2 gap-5">

              <div>

                <label className="font-semibold">
                  Price
                </label>

                <input
                  type="number"
                  min={0}
                  name="price"
                  value={formData.price}
                  onChange={changeHandler}
                  className="w-full mt-2 border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#E22227] outline-none"
                />

              </div>

              <div>

                <label className="font-semibold">
                  Stock
                </label>

                <input
                  type="number"
                  min={0}
                  name="stock"
                  value={formData.stock}
                  onChange={changeHandler}
                  className="w-full mt-2 border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#E22227] outline-none"
                />

              </div>

            </div>

            <div>

              <label className="font-semibold">
                Category
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={changeHandler}
                className="w-full mt-2 border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#E22227] outline-none"
              >
                <option value="">Select Category</option>
                <option value="T-Shirt">T-Shirt</option>
                <option value="Sweatshirt">Sweatshirt</option>
                <option value="Hoodie">Hoodie</option>
                <option value="Shirt">Shirt</option>
                <option value="Jeans">Jeans</option>
              </select>

            </div>

            <div className="flex gap-4 pt-4">

              <button
                type="submit"
                disabled={updating}
                className="bg-[#E22227] hover:bg-[#C7080C] text-white px-8 py-3 rounded-xl font-semibold transition"
              >
                {updating ? "Updating..." : "Update Product"}
              </button>

              <button
                type="button"
                onClick={() => navigate("/admin/products")}
                className="border px-8 py-3 rounded-xl font-semibold hover:bg-gray-100"
              >
                Cancel
              </button>

            </div>

          </form>

        </div>

      </div>

    </div>
  );
}

export default EditProduct;