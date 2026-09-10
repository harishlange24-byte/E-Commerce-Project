import {
  FaShippingFast,
  FaUndoAlt,
  FaLock,
  FaHeadset,
} from "react-icons/fa";

const features = [
  {
    icon: <FaShippingFast size={34} />,
    title: "Free Shipping",
    desc: "Free delivery on all orders above ₹999",
  },
  {
    icon: <FaUndoAlt size={34} />,
    title: "Easy Returns",
    desc: "7 Days hassle free return policy",
  },
  {
    icon: <FaLock size={34} />,
    title: "Secure Payment",
    desc: "100% secure online payment gateway",
  },
  {
    icon: <FaHeadset size={34} />,
    title: "24/7 Support",
    desc: "Dedicated customer support anytime",
  },
];

const WhyChoose = () => {
  return (
    <section className="bg-[#222B31] py-20">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">

          <p className="uppercase tracking-[6px] text-[#E22227] font-semibold">
            Why Choose Us
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
            Experience Premium Fashion
          </h2>

          <div className="w-24 h-1 bg-[#E22227] mx-auto mt-5 rounded-full"></div>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {features.map((item, index) => (

            <div
              key={index}
              className="group bg-[#2d363c] rounded-2xl p-8 text-center border border-[#55666E]
              hover:border-[#E22227]
              hover:-translate-y-2
              transition-all duration-300"
            >

              <div
                className="w-20 h-20 mx-auto rounded-full bg-[#E22227]
                flex items-center justify-center text-white
                group-hover:scale-110 transition"
              >
                {item.icon}
              </div>

              <h3 className="text-xl font-bold text-white mt-6">
                {item.title}
              </h3>

              <p className="text-gray-300 mt-3 leading-7">
                {item.desc}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default WhyChoose;