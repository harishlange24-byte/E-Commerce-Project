import React, { useContext } from "react";
import { ProductContext } from "../context/ProductContext";
import ProductCard from "../components/ProductCard";
import { useNavigate } from "react-router-dom";
import Loader from "../components/Loader"


const FeaturedProducts = () => {
  const { products, loading } = useContext(ProductContext);
  const navigate = useNavigate();

  if (loading) {
    return <Loader/>
  }

  return (
    <section className="py-24 bg-[#f8f8f8]">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <p className="uppercase tracking-[6px] text-[#E22227] font-semibold">
            Featured Collection
          </p>

          <h2 className="text-5xl font-black text-[#222B31] mt-3">
            Trending Products
          </h2>

          <p className="text-gray-500 mt-5 max-w-2xl mx-auto text-lg">
            Discover premium fashion crafted with elegance, comfort and
            timeless style. Handpicked pieces made for every occasion.
          </p>

        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

          {products
            ?.slice(0, 8)
            .map((product) => (
              <ProductCard
                key={product._id}
                product={product}
              />
            ))}

        </div>

        <div className="flex justify-center mt-16">

          <button
            onClick={() => navigate("/products")}
            className="
            px-10
            py-4
            rounded-full
            bg-[#E22227]
            text-white
            font-semibold
            text-lg
            hover:bg-[#C7080C]
            duration-300
            hover:scale-105
            shadow-xl
            "
          >
            View All Products →
          </button>

        </div>

      </div>

    </section>
  );
};

export default FeaturedProducts;