import { useContext, useEffect } from "react";
import { ProductContext } from "../context/ProductContext";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";

const AllProducts = () => {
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
  }, [search, sort, selectedCategory, setCurrentPage]);

  let filteredProducts = [...products];

  if (selectedCategory.length > 0) {
    filteredProducts = filteredProducts.filter((product) =>
      selectedCategory.includes(product.category)
    );
  }

  filteredProducts = filteredProducts.filter((product) =>
    (product.title || "").toLowerCase().includes(search.toLowerCase())
  );

  if (sort === "low-high") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "high-low") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  if (sort === "newest") {
    filteredProducts.sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );
  }

  const totalPage = Math.ceil(filteredProducts.length / productPerPage);
  const indexOfLastProduct = currentPage * productPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productPerPage;
  const currentProducts = filteredProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );

  if (loading) {
    return (
      <main className="min-h-screen bg-[#F8F8F8] py-4">
        <Loader />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F8F8F8] py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <section className="mb-8">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-[#E22227]">
            Our Collection
          </p>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#222B31] mt-1">
            All Products
          </h1>

          <p className="text-gray-500 mt-3">
            {filteredProducts.length} product(s) found
          </p>
        </section>

        {currentProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {currentProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center bg-white rounded-3xl shadow-lg p-12">
            No products found.
          </div>
        )}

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
              return (
                <button
                  type="button"
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={
                    currentPage === page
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
    </main>
  );
};

export default AllProducts;
