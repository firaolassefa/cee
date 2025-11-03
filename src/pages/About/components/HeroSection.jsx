import React from "react";
import heroBg from "../../../assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section className="relative w-full overflow-hidden min-h-[400px]">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center 40%",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute right-0 top-0 w-full md:w-1/2 h-full z-0 pointer-events-none">
          <img
            src="/images/about-hero-products.png"
            alt="Products"
            className="object-cover object-right w-full h-full opacity-30"
          />
        </div>
      </div>

      <div className="container mx-auto px-4 py-32 relative z-10">
        <h1 className="text-7xl font-extrabold text-white leading-tight drop-shadow-lg">
          About Us
        </h1>
      </div>
    </section>
  );
};

export default Hero;
