import { useNavigate } from "react-router-dom";


const categories = [
  {
    name: "T-Shirts",
    image:
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=900",
  },
  {
    name: "Sweatshirts",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=900",
  },
  {
    name: "Hoodies",
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=900",
  },
];

const Categories = () => {
  const navigate = useNavigate();

  return (
    <section className="py-24 bg-[#F8F8F8]">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">

          <p className="uppercase tracking-[6px] text-[#E22227] font-semibold">
            Collections
          </p>

          <h2 className="text-5xl font-black text-[#222B31] mt-4">
            Shop By Category
          </h2>

          <p className="mt-5 text-gray-500 max-w-2xl mx-auto">
            Discover premium collections crafted with timeless elegance.
          </p>

        </div>

        <div className="grid lg:grid-cols-3 gap-8">

          {categories.map((item) => (

            <div
              key={item.name}
              className="group relative overflow-hidden rounded-3xl cursor-pointer h-[520px]"
              onClick={() => navigate("/")}
            >

              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/55 transition duration-500"></div>

              <div className="absolute inset-0 flex flex-col justify-end p-10">

                <p className="uppercase tracking-[5px] text-[#E22227] font-semibold mb-3">
                  Premium Collection
                </p>

                <h2 className="text-5xl font-black text-white">
                  {item.name}
                </h2>

                <button
                  className="
                  mt-8
                  w-fit
                  px-8
                  py-3
                  rounded-full
                  bg-[#E22227]
                  text-white
                  font-semibold
                  hover:bg-[#C7080C]
                  transition
                  duration-300
                  hover:scale-105
                  "
                >
                  Explore →
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default Categories;
