import { useContext } from "react";
import { Link } from "react-router-dom";
import {
  FaHeart,
  FaShoppingCart,
  FaTrash,
  FaEye,
} from "react-icons/fa";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import Loader from "../components/Loader";
import { toast } from "react-toastify";

const priceFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const Wishlist = () => {
  const {
    wishlist,
    loading,
    removeFromWishlist,
    clearWishlist,
  } = useContext(WishlistContext);

  const { addItem } = useContext(CartContext);

  if (loading) {
    return <Loader />
      
   }

  if (!wishlist || (wishlist?.products?.length || 0) === 0) {
    return (
      <main className="min-h-screen bg-[#F8F8F8] py-4 flex items-center justify-center">
        <div className="py-20 text-center bg-white rounded-3xl shadow-lg p-12 max-w-lg w-full mx-6">
          <FaHeart size={50} className="mx-auto mb-4 text-red-400" />

          <h2 className="text-2xl font-black text-[#222B31]">
            Wishlist is Empty
          </h2>

          <p className="mt-2 text-gray-500">
            Save products to buy later.
          </p>

          <Link to="/">
            <button className="mt-6 px-6 py-3 rounded-full bg-[#E22227] text-white font-semibold hover:bg-[#C7080C] transition duration-300 shadow-lg">
              Start Shopping
            </button>
          </Link>
        </div>
      </main>
    );
  }

  const cartHandle = async (productId) => {
    try {
      await addItem(productId);
      toast.success("Added to cart!");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to add to cart");
    }
  };

  const clearWishlistHandle = async () => {
    try {
      await clearWishlist();
      toast.success("Wishlist cleared!");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to clear wishlist");
    }
  };

  return (
    <main className="min-h-screen bg-[#F8F8F8] py-4">
      <section className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.18em] text-[#E22227]">
            Saved Products
          </p>

          <h1 className="text-4xl lg:text-5xl font-black text-[#222B31] mt-1">Wishlist</h1>

          <p className="text-gray-500 mt-3">
            {wishlist?.products?.length || 0} product(s)
          </p>
        </div>

        <button
          onClick={clearWishlistHandle}
          className="px-5 py-2.5 rounded-full bg-red-600 text-white font-semibold hover:bg-red-700 transition duration-300 flex items-center gap-2"
        >
          <FaTrash />
          Clear Wishlist
        </button>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {(wishlist?.products ?? []).map((item) => (
          <article
            key={item._id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition duration-300"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-64 object-cover"
            />

            <div className="space-y-4 p-5">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.16em] text-[#E22227]">
                  {item.category}
                </p>

                <h2 className="mt-1 text-lg font-black">
                  {item.title}
                </h2>

                <p className="font-black text-[#E22227] mt-3 text-2xl">
                  {priceFormatter.format(item.price)}
                </p>
              </div>

              <div className="grid gap-3">
                <Link
                  to={`/product/${item._id}`}
                  className="w-full"
                >
                  <button className="px-6 py-3 rounded-full border-2 border-[#222B31] text-[#222B31] font-semibold hover:bg-[#222B31] hover:text-white transition duration-300 w-full flex items-center justify-center gap-2">
                    <FaEye />
                    View Details
                  </button>
                </Link>

                <button
                  onClick={() => cartHandle(item._id)}
                  className="px-6 py-3 rounded-full bg-[#E22227] text-white font-semibold hover:bg-[#C7080C] transition duration-300 shadow-lg w-full flex items-center justify-center gap-2"
                >
                  <FaShoppingCart />
                  Add to Cart
                </button>

                <button
                  onClick={() =>
                    removeFromWishlist(item._id)
                  }
                  className="px-5 py-2.5 rounded-full bg-red-600 text-white font-semibold hover:bg-red-700 transition duration-300 w-full flex items-center justify-center gap-2"
                >
                  <FaTrash />
                  Remove
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
};

export default Wishlist;
