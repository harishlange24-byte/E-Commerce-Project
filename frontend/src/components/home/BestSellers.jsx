import { useContext } from "react";
import { ProductContext } from "../../context/ProductContext";
import ProductCard from "../ProductCard";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const BestSellers = () => {
  const { products } = useContext(ProductContext);

  return (
    <section className="bg-[#222B31] py-24">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">

          <p className="uppercase tracking-[6px] text-[#E22227] font-semibold">
            Best Sellers
          </p>

          <h2 className="text-5xl font-black text-white mt-4">
            Customer Favorites
          </h2>

          <p className="text-gray-400 mt-5">
            Most loved pieces by our customers.
          </p>

        </div>

        <Swiper
          modules={[Autoplay, Navigation]}
          navigation
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          loop={true}
          spaceBetween={30}
          breakpoints={{
            320: {
              slidesPerView: 1,
            },
            640: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
            1280: {
              slidesPerView: 4,
            },
          }}
        >
          {products?.slice(0, 8).map((product) => (
            <SwiperSlide key={product._id}>
              <ProductCard product={product} />
            </SwiperSlide>
          ))}
        </Swiper>

      </div>

    </section>
  );
};

export default BestSellers;