import { useContext, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import { ProductContext } from "../context/ProductContext";
import HeroSection from "../components/HeroSection";
import FeaturedProducts from "../components/FeaturedProducts";
import WhyChoose from "../components/WhyChoose";
import Categories from "../components/Categories";
import BestSellers from "../components/home/BestSellers";
import Newsletter from "../components/home/Newsletter";
import Footer from "../components/Footer";
import Loader from "../components/Loader";

const Home = () => {
  const {
    products,
    loading,
    search,
    sort,
    selectedCategory,
    currentPage,
    setCurrentPage,
    productPerPage,
  } = useContext(ProductContext);

  useEffect(() => {
    setCurrentPage(1);
  }, [sort, search, selectedCategory, setCurrentPage]);

  let filteredProducts = [...products];

  if (selectedCategory.length > 0) {
    filteredProducts = filteredProducts.filter((product) =>
      selectedCategory.includes(product.category)
    );
  }

  filteredProducts = filteredProducts.filter((product) =>
    (product.title || "").toLowerCase().includes(search.toLowerCase())
  );

  const sortedProducts = [...filteredProducts];

  if (sort === "low-high") {
    sortedProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "high-low") {
    sortedProducts.sort((a, b) => b.price - a.price);
  }

  if (sort === "newest") {
    sortedProducts.sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );
  }

  const totalPage = Math.ceil(sortedProducts.length / productPerPage);
  const indexOfLastPage = currentPage * productPerPage;
  const indexOfFirstPage = indexOfLastPage - productPerPage;
  const currentProducts = sortedProducts.slice(
    indexOfFirstPage,
    indexOfLastPage
  );

  return (
    <main className="min-h-screen bg-[#F8F8F8]">
      <HeroSection />
      <FeaturedProducts />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 py-12 sm:py-16">
        <div className="text-center mb-10 sm:mb-12">
          <p className="uppercase tracking-[4px] text-[#E22227] font-semibold text-sm">
            Featured Collection
          </p>
          <h2 className="text-3xl sm:text-5xl font-black mt-3 text-[#222B31]">
            Trending Products
          </h2>
          <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
            Discover premium fashion curated for modern lifestyles.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {loading ? (
            <div className="col-span-full flex justify-center py-12">
              <Loader />
            </div>
          ) : currentProducts.length > 0 ? (
            currentProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))
          ) : (
            <div className="col-span-full text-center py-12 bg-white rounded-3xl shadow-lg">
              <p className="text-gray-500">No products found.</p>
            </div>
          )}
        </div>

        {totalPage > 1 && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
              className="px-6 py-3 rounded-full border-2 border-[#222B31] text-[#222B31] font-semibold hover:bg-[#222B31] hover:text-white transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>

            {Array.from({ length: totalPage }, (_, index) => {
              const page = index + 1;
              const active = currentPage === page;
              return (
                <button
                  type="button"
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={
                    active
                      ? "px-6 py-3 rounded-full bg-[#E22227] text-white font-semibold shadow-lg"
                      : "px-6 py-3 rounded-full border-2 border-[#222B31] text-[#222B31] font-semibold hover:bg-[#222B31] hover:text-white transition duration-300"
                  }
                >
                  {page}
                </button>
              );
            })}

            <button
              type="button"
              disabled={currentPage === totalPage}
              onClick={() => setCurrentPage(currentPage + 1)}
              className="px-6 py-3 rounded-full border-2 border-[#222B31] text-[#222B31] font-semibold hover:bg-[#222B31] hover:text-white transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        )}
      </div>

      <WhyChoose />
      <Categories />
      <BestSellers />
      <Newsletter />
      <Footer />
    </main>
  );
};

export default Home;
