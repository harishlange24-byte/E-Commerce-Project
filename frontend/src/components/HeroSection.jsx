import React from "react";
import { useNavigate } from "react-router-dom";
import heroImg from "../assets/heros.png";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="pt-32 bg-[#222B31] relative overflow-hidden bg-gradient-to-r from-[#161B1F] via-[#222B31] to-[#2E3940] min-h-[92vh] flex items-center">

      {/* Background Glow */}
      <div className="absolute right-24 top-20 w-[500px] h-[500px] rounded-full bg-[#E22227]/20 blur-[130px]" />
      <div className="absolute right-52 bottom-10 w-[350px] h-[350px] rounded-full bg-white/10 blur-[120px]" />

      {/* AVYRO Watermark */}
      <h1 className="absolute bottom-0 right-8 text-[180px] font-black text-white/5 select-none tracking-widest">
        AVYRO
      </h1>

      <div className="max-w-7xl mx-auto w-full px-10 grid lg:grid-cols-2 items-center">

        {/* LEFT */}
        <div className="z-10">

          <p className="uppercase tracking-[6px] text-[#D1D5DB] text-sm mb-6">
            New Collection 2026
          </p>

          <h1 className="text-6xl lg:text-7xl font-black leading-none text-white">

            UNLEASH

            <br />

            YOUR

            <br />

            <span className="text-[#E22227]">
              STYLE
            </span>

          </h1>

          <p className="mt-8 text-lg text-gray-300 leading-8 max-w-lg">

            Premium streetwear crafted for people who don't
            follow trends—they create them.

            Minimal. Luxury. Timeless.

          </p>

          {/* Tags */}

          <div className="flex flex-wrap gap-4 mt-10">

            <span className="border border-gray-500 rounded-full px-5 py-2 text-gray-300">
              Minimal
            </span>

            <span className="border border-gray-500 rounded-full px-5 py-2 text-gray-300">
              Premium
            </span>

            <span className="border border-gray-500 rounded-full px-5 py-2 text-gray-300">
              Streetwear
            </span>

          </div>

          {/* Buttons */}

          <div className="flex gap-5 mt-12">

            <button
              onClick={() => navigate("/")}
              className="bg-[#E22227] hover:bg-[#C7080C] px-9 py-4 rounded-full font-semibold text-white shadow-xl hover:scale-105 duration-300"
            >
              Shop Now
            </button>

            <button
              className="border border-white px-9 py-4 rounded-full text-white hover:bg-white hover:text-[#222B31] duration-300"
            >
              Explore Collection
            </button>

          </div>

        </div>

        {/* RIGHT */}

        <div className="relative flex justify-center items-center">
          
           <div className="absolute w-[550px] h-[550px] rounded-full border border-white/10 z-0"></div>
           <div className="absolute w-[420px] h-[420px] rounded-full border border-white/5 z-0"></div>
          <img
            src={heroImg}
            alt="Hero"
            className="relative z-10 h-[720px] object-contain drop-shadow-[0_35px_60px_rgba(0,0,0,0.6)]"
          />

        </div>

      </div>

    </section>
  );
};

export default HeroSection;