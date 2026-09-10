import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import { FaHeart, FaRegHeart, FaStar } from "react-icons/fa";
import { toast } from "react-toastify";

const priceFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const ProductCard = ({ product }) => {
  const { addItem } = useContext(CartContext);
  const {
    wishlist,
    removeFromWishlist,
    addWishlist,
  } = useContext(WishlistContext);

  const isWishlisted = (wishlist?.products ?? []).some(
    (item) => item._id === product?._id
  );

  const handleWishlistToggle = async () => {
    try {
      if (isWishlisted) {
        await removeFromWishlist(product._id);
        toast.success("Removed from wishlist!");
      } else {
        await addWishlist(product._id);
        toast.success("Added to wishlist!");
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Wishlist action failed");
    }
  };

  const handleAddToCart = async () => {
    try {
      await addItem(product._id);
      toast.success("Added to cart!");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to add to cart");
    }
  };

  return (
    <article className="group w-full rounded-3xl overflow-hidden bg-[#2B353C] shadow-lg hover:shadow-2xl hover:shadow-[#E22227]/20 transition-all duration-500 hover:-translate-y-2">

      {/* IMAGE */}

      <div className="relative overflow-hidden">

        <img
          src={product?.image}
          alt={product?.title}
          className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Wishlist */}

        <button
          onClick={handleWishlistToggle}
          className="absolute top-4 right-4 w-11 h-11 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white hover:bg-[#E22227] duration-300"
        >
          {isWishlisted ? (
            <FaHeart className="text-red-500" />
          ) : (
            <FaRegHeart />
          )}
        </button>

      </div>

      {/* CONTENT */}

      <div className="p-6 flex flex-col gap-4">

        {/* Category */}

        <p className="uppercase tracking-[3px] text-xs text-[#E22227] font-semibold">
          {product?.category}
        </p>

        {/* Title */}

        <h2 className="text-2xl font-bold text-white line-clamp-2 min-h-[60px]">
          {product?.title}
        </h2>

        {/* Rating */}

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-1">

            {[1, 2, 3, 4, 5].map((star) => (
              <FaStar
                key={star}
                size={14}
                className={
                  star <= Math.round(product?.averageRatings || 0)
                    ? "text-yellow-400"
                    : "text-gray-500"
                }
              />
            ))}

          </div>

          <span className="text-sm text-gray-400">
            ({product?.numReviews || 0})
          </span>

        </div>

        {/* Price */}

        <div>

          <h3 className="text-3xl font-black text-white">
            {priceFormatter.format(product?.price || 0)}
          </h3>

          <p className="text-sm text-gray-400 mt-1">
            Inclusive of all taxes
          </p>

        </div>

        {/* Buttons */}

        <div className="flex flex-col gap-3 mt-2">

          <button
            onClick={handleAddToCart}
            className="w-full py-3 rounded-full bg-[#E22227] hover:bg-[#C7080C] text-white font-semibold transition duration-300"
          >
            Add To Cart
          </button>

          <Link to={`/product/${product?._id}`}>
            <button className="w-full py-3 rounded-full border border-[#55666E] text-white hover:bg-white hover:text-[#222B31] transition duration-300">
              View Details →
            </button>
          </Link>

        </div>

      </div>

    </article>
  );
};

export default ProductCard;
