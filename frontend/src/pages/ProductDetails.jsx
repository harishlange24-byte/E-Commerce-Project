import { useContext, useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";
import { ProductContext } from "../context/ProductContext";
import { WishlistContext } from "../context/WishlistContext";
import ProductCard from "../components/ProductCard";
import {
  deleteReview,
  getProductById,
  giveReview,
} from "../services/product.service";
import { toast } from "react-toastify";
import { FaHeart, FaShoppingCart, FaBolt } from "react-icons/fa";
import Loader from "../components/Loader";

const priceFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const ProductDetails = () => {
  const { products } = useContext(ProductContext);
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const { addItem } = useContext(CartContext);
  const { wishlist, addWishlist, removeFromWishlist } =
    useContext(WishlistContext);

  const [loading, setLoading] = useState(false);
  const [product, setProduct] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [actionLoading, setActionLoading] = useState({
    cart: false,
    wishlist: false,
    buyNow: false,
  });

  const currentUserId = user?._id || user?.id;

  const relatedProducts = (products ?? [])
    .filter(
      (item) =>
        item.category === product?.category && item._id !== product?._id
    )
    .slice(0, 4);

  const isInWishlist = (wishlist?.products ?? []).some(
    (p) => p._id === product?._id
  );

  const toggleWishlist = async () => {
    if (!user) {
      toast.warning("Please login to manage wishlist");
      navigate("/login");
      return;
    }
    if (!product || actionLoading.wishlist) return;
    try {
      setActionLoading((s) => ({ ...s, wishlist: true }));
      if (isInWishlist) {
        await removeFromWishlist(product._id);
        toast.success("Removed from wishlist!");
      } else {
        await addWishlist(product._id);
        toast.success("Added to wishlist!");
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Wishlist action failed");
    } finally {
      setActionLoading((s) => ({ ...s, wishlist: false }));
    }
  };

  const addToCartHandler = async () => {
    if (!user) {
      toast.warning("Please login to add to cart");
      navigate("/login");
      return;
    }
    if (!product || actionLoading.cart) return;
    try {
      setActionLoading((s) => ({ ...s, cart: true }));
      await addItem(product._id);
      toast.success("Added to cart!");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to add to cart");
    } finally {
      setActionLoading((s) => ({ ...s, cart: false }));
    }
  };

  const buyNowHandler = async () => {
    if (!user) {
      toast.warning("Please login to checkout");
      navigate("/login");
      return;
    }
    if (!product || actionLoading.buyNow) return;
    try {
      setActionLoading((s) => ({ ...s, buyNow: true }));
      await addItem(product._id);
      toast.success("Added to cart, going to checkout…");
      navigate("/checkout");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to add to cart");
    } finally {
      setActionLoading((s) => ({ ...s, buyNow: false }));
    }
  };

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const res = await getProductById(id);
      setProduct(res.data.product);
    } catch (err) {
      console.log(err.response?.data || err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const submitReview = async (event) => {
    event.preventDefault();
    if (!user) {
      toast.warning("Please login to submit a review");
      navigate("/login");
      return;
    }
    try {
      await giveReview(product._id, {
        ratings: rating,
        comments: comment,
      });
      toast.success("Review added");
      setComment("");
      setRating(5);
      fetchProduct();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add review");
      console.log(err.response?.data || err);
    }
  };

  const deleteReviewHandler = async () => {
    try {
      await deleteReview(product._id);
      toast.success("Review deleted");
      fetchProduct();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete review");
      console.log(err.response?.data || err);
    }
  };

  if (loading) {
    return <Loader />;
  }

  if (!product) {
    return (
      <main className="min-h-screen bg-[#F8F8F8] py-4">
        <div className="py-20 text-center bg-white rounded-3xl shadow-lg p-12">
          Product not found.
        </div>
      </main>
    );
  }

  const stockDisabled = product.stock <= 0;

  return (
    <main className="min-h-screen bg-[#F8F8F8] py-6 sm:py-8">
      <section className="max-w-7xl mx-auto px-5 sm:px-6 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div className="relative">
          <div className="rounded-[35px] overflow-hidden bg-[#F8F8F8] shadow-2xl border border-gray-100">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-[500px] lg:h-[650px] object-cover hover:scale-105 duration-700"
            />
          </div>

          <div
            className={`absolute top-6 left-6 px-5 py-2 rounded-full font-semibold shadow-xl ${
              product.stock > 0
                ? "bg-green-600 text-white"
                : "bg-red-600 text-white"
            }`}
          >
            {product.stock > 0 ? "In Stock" : "Out of Stock"}
          </div>
        </div>

        <div>
          <span className="inline-block px-5 py-2 rounded-full bg-[#E22227] text-white font-semibold tracking-wider">
            {product.category}
          </span>

          <h1 className="mt-6 text-3xl sm:text-5xl font-black text-[#222B31] leading-tight">
            {product.title}
          </h1>

          <div className="flex items-center gap-4 mt-8 flex-wrap">
            <div className="flex text-yellow-400 text-xl">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i}>
                  {i < Math.round(product?.averageRatings || 0) ? "★" : "☆"}
                </span>
              ))}
            </div>
            <span className="text-gray-600 font-medium">
              {product?.averageRatings?.toFixed?.(1) || "0"} (
              {product?.numReviews || 0} Reviews)
            </span>
          </div>

          <div className="mt-8">
            <h2 className="text-4xl sm:text-5xl font-black text-[#E22227]">
              {priceFormatter.format(product.price)}
            </h2>
          </div>

          <p className="mt-8 text-lg text-gray-600 leading-9">
            {product.description}
          </p>

          <div className="grid grid-cols-2 gap-5 mt-10">
            <div className="bg-[#F8F8F8] rounded-2xl p-5 border border-gray-100">
              <h4 className="font-bold text-[#222B31]">Premium Quality</h4>
              <p className="text-gray-500 mt-2">100% Cotton Fabric</p>
            </div>
            <div className="bg-[#F8F8F8] rounded-2xl p-5 border border-gray-100">
              <h4 className="font-bold text-[#222B31]">Fast Delivery</h4>
              <p className="text-gray-500 mt-2">2-5 Business Days</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 sm:gap-5 mt-12">
            <button
              onClick={addToCartHandler}
              disabled={stockDisabled || actionLoading.cart}
              className="bg-[#E22227] hover:bg-[#C7080C] text-white px-8 sm:px-10 py-4 rounded-full font-bold shadow-xl hover:scale-105 duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <FaShoppingCart size={16} />
              {actionLoading.cart ? "Adding…" : "Add To Cart"}
            </button>

            <button
              onClick={buyNowHandler}
              disabled={stockDisabled || actionLoading.buyNow}
              className="border-2 border-[#222B31] px-8 sm:px-10 py-4 rounded-full font-bold hover:bg-[#222B31] hover:text-white duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <FaBolt size={16} />
              {actionLoading.buyNow ? "Going…" : "Buy Now"}
            </button>

            <button
              onClick={toggleWishlist}
              disabled={actionLoading.wishlist}
              className={`w-16 h-16 rounded-full border-2 flex items-center justify-center duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${
                isInWishlist
                  ? "bg-[#E22227] text-white border-[#E22227]"
                  : "border-[#E22227] text-[#E22227] hover:bg-[#E22227] hover:text-white"
              }`}
            >
              <FaHeart size={24} />
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto mt-20 sm:mt-24 px-5 sm:px-6">
        <div className="bg-white rounded-[35px] shadow-xl p-6 sm:p-10 border border-gray-100">
          <div className="flex items-center justify-between flex-wrap gap-5">
            <div>
              <p className="uppercase tracking-[4px] text-[#E22227] font-semibold">
                Reviews
              </p>
              <h2 className="text-3xl sm:text-4xl font-black text-[#222B31] mt-2">
                Write Your Review
              </h2>
            </div>
            <div className="text-right">
              <h1 className="text-4xl sm:text-5xl font-black text-[#E22227]">
                {product?.averageRatings?.toFixed?.(1) || "0"}
              </h1>
              <p className="text-gray-500">Average Rating</p>
            </div>
          </div>

          <form onSubmit={submitReview} className="mt-10 space-y-6">
            <div>
              <label className="font-semibold block mb-2">Rating</label>
              <select
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="w-full border rounded-xl p-4 outline-none focus:border-[#E22227]"
              >
                <option value={5}>⭐⭐⭐⭐⭐ Excellent</option>
                <option value={4}>⭐⭐⭐⭐ Great</option>
                <option value={3}>⭐⭐⭐ Good</option>
                <option value={2}>⭐⭐ Average</option>
                <option value={1}>⭐ Poor</option>
              </select>
            </div>
            <div>
              <label className="font-semibold block mb-2">Comment</label>
              <textarea
                rows={6}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Tell us about the product..."
                className="w-full border rounded-xl p-5 outline-none resize-none focus:border-[#E22227]"
              />
            </div>
            <button
              type="submit"
              className="bg-[#E22227] hover:bg-[#C7080C] text-white px-10 py-4 rounded-full font-bold duration-300 hover:scale-105"
            >
              Submit Review
            </button>
          </form>
        </div>
      </section>

      <section className="max-w-7xl mx-auto mt-16 sm:mt-20 px-5 sm:px-6">
        <h2 className="text-3xl sm:text-4xl font-black mb-10 text-[#222B31]">
          Customer Reviews
        </h2>

        {(product?.reviews?.length || 0) === 0 ? (
          <div className="bg-white rounded-3xl shadow-lg p-16 text-center text-gray-500 border border-gray-100">
            No Reviews Yet.
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-8">
            {(product?.reviews ?? []).map((review) => (
              <div
                key={review._id}
                className="bg-white rounded-[30px] shadow-xl p-8 hover:-translate-y-2 duration-300 border border-gray-100"
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-[#E22227] text-white flex items-center justify-center font-bold text-xl">
                      {review.user?.username
                        ?.charAt?.(0)
                        ?.toUpperCase?.() || "U"}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">
                        {review.user?.username || "User"}
                      </h3>
                      <p className="text-gray-500 text-sm">Verified Buyer</p>
                    </div>
                  </div>
                  {review.user?._id === currentUserId && (
                    <button
                      onClick={deleteReviewHandler}
                      className="text-red-600 font-semibold hover:underline"
                    >
                      Delete
                    </button>
                  )}
                </div>
                <div className="flex text-yellow-400 text-xl mt-5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i}>
                      {i < review.ratings ? "★" : "☆"}
                    </span>
                  ))}
                </div>
                <p className="mt-5 text-gray-600 leading-8">
                  {review.comments}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="max-w-7xl mx-auto mt-20 sm:mt-24 px-5 sm:px-6">
        <div className="text-center mb-14">
          <p className="uppercase tracking-[4px] text-[#E22227] font-semibold">
            More Collection
          </p>
          <h2 className="text-3xl sm:text-5xl font-black mt-3 text-[#222B31]">
            Related Products
          </h2>
          <p className="text-gray-500 mt-4">
            Customers also loved these products.
          </p>
        </div>
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6 sm:gap-8">
          {relatedProducts.map((prod) => (
            <ProductCard key={prod._id} product={prod} />
          ))}
        </div>
      </section>

      <div className="hidden lg:block max-w-7xl mx-auto px-5 sm:px-6 grid md:grid-cols-3 gap-6 mt-16">
        <div className="text-center p-6 rounded-2xl bg-white shadow-md border border-gray-100">
          <div className="text-4xl">🚚</div>
          <h3 className="font-bold mt-4">Free Shipping</h3>
          <p className="text-gray-500 mt-2">On orders above ₹999</p>
        </div>
        <div className="text-center p-6 rounded-2xl bg-white shadow-md border border-gray-100">
          <div className="text-4xl">🔒</div>
          <h3 className="font-bold mt-4">Secure Payment</h3>
          <p className="text-gray-500 mt-2">100% Protected Checkout</p>
        </div>
        <div className="text-center p-6 rounded-2xl bg-white shadow-md border border-gray-100">
          <div className="text-4xl">↩️</div>
          <h3 className="font-bold mt-4">Easy Returns</h3>
          <p className="text-gray-500 mt-2">7 Days Return Policy</p>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 lg:hidden bg-white shadow-[0_-8px_25px_rgba(0,0,0,.12)] border-t p-4 flex justify-between items-center z-50">
        <div>
          <p className="text-sm text-gray-500">Price</p>
          <h2 className="text-2xl font-black text-[#E22227]">
            {priceFormatter.format(product.price)}
          </h2>
        </div>
        <button
          onClick={addToCartHandler}
          disabled={stockDisabled || actionLoading.cart}
          className="bg-[#E22227] hover:bg-[#C7080C] text-white font-bold px-8 py-4 rounded-full disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {actionLoading.cart ? "Adding…" : "Add To Cart"}
        </button>
      </div>
    </main>
  );
};

export default ProductDetails;
