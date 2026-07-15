import React from "react";
import { ArrowRight } from "lucide-react";

const Hero4 = () => {
  return (
    <section className=" py-16 px-3 lg:h-[30%]">
      <div className="max-w-7xl mx-auto bg-[#171733] border border-[#2c2c5a] rounded-[35px] px-12 py-20 flex flex-col lg:flex-row items-center justify-between gap-12">

        {/* Left Content */}
        <div className="max-w-xl">
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
            <span className="text-white">Build. Scale.</span>
            <br />
            <span className="bg-linear-to-r from-[#5865F2] to-[#7A5AF8] bg-clip-text text-transparent">
              Grow Your Digital Business.
            </span>
          </h1>

          <p className="mt-8 text-gray-400 text-xl leading-9">
            Web, app, and marketing solutions designed for faster
            growth, smarter scaling, and global success.
          </p>
        </div>

        {/* Right Buttons */}
        <div className="flex flex-col sm:flex-row gap-6">
          <button className="bg-[#5865F2] hover:bg-[#4755e6] transition-all duration-300 text-white px-10 py-5 rounded-2xl text-xl font-semibold flex items-center gap-3">
            Start Your Project
            <ArrowRight size={22} />
          </button>

          <button className="border border-[#303055] hover:border-[#5865F2] transition-all duration-300 text-white px-10 py-5 rounded-2xl text-xl font-semibold">
            Book a Free Call
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero4;