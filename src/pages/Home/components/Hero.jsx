import React from "react";
import mockup1_2 from "../../../assets/img/hero/mockup 1 2.png";
import mockup1_3 from "../../../assets/img/hero/mockup 1 3.png";
import heroBgImage from "../../../assets/img/hero/Untitled.png";

const Hero = () => {
  const primaryPink = "bg-[#FF6BBB]";

  return (
    // **FIX:** Changed 'py-24 pt-10 md:py-32' to 'py-12 md:py-20'
    // This reduces the large padding from the top (`py-24` and `md:py-32`).
    <section className="relative py-10 md:py-10 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroBgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      ></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-normal leading-tight text-black mb-5">
              Natural Beauty,
              <br />
              <span className="font-light">Perfected for You</span>
            </h1>
            <p className="text-base sm:text-lg md:text-lg leading-relaxed text-gray-600 mb-8 md:mb-10 max-w-lg">
              Experience the glow of naturally radiant, healthy skin with CEEN
              products. Our ingredients rich in antioxidants and deeply
              nourishing. Paired with this formula delivers proven results.
            </p>
            <button
              className={`${primaryPink} text-white px-8 sm:px-10 py-3 sm:py-4 rounded-full text-base sm:text-lg font-semibold shadow-lg transition duration-300 hover:bg-[#d94c97]`}
            >
              Explore →
            </button>
          </div>

          {/* Images */}
          <div className="relative h-96 sm:h-[400px] md:h-[500px] flex items-center justify-center">
            <img
              src={mockup1_2}
              alt="CEEN product mockup 1"
              className="w-64 sm:w-80 md:w-96 h-auto object-contain absolute top-8 left-1/2 transform -translate-x-3/4 -rotate-1 z-30 filter drop-shadow-xl transition duration-500 hover:scale-[1.03] hover:rotate-0 hover:drop-shadow-2xl"
            />
            <img
              src={mockup1_3}
              alt="CEEN product mockup 2"
              className="w-52 sm:w-64 md:w-80 h-auto object-contain absolute bottom-10 right-8 transform rotate-2 z-20 opacity-90 filter drop-shadow-xl transition duration-500 hover:scale-[1.03] hover:rotate-0 hover:drop-shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;