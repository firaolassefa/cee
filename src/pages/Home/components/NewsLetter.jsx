// src/pages/Home/components/Newsletter.jsx
import React from "react";
import frameImage from "../../../assets/Frame 4015.png";
import vectorImage from "../../../assets/Vector.png"; 

const Newsletter = () => {
  const primaryPink = "bg-[#FF6BBB]";
  return (
    <section className="py-20 bg-white flex justify-center px-4">
      <div
        className={`relative w-[90%] h-auto lg:h-[250px] max-w-6xl ${primaryPink} rounded-[40px] p-8 md:p-16 flex flex-col lg:flex-row items-center justify-between shadow-2xl overflow-visible`}
      >
        {/* Text Content */}
        <div className="flex-1 text-white z-10 lg:pr-10 text-center lg:text-left">
          <h2 className="font-extrabold text-3xl md:text-3xl leading-tight mb-3 mt-5">
            Join Our Beauty Community
          </h2>
          <p className="font-normal text-sm md:text-base leading-relaxed text-white/80 mb-8 max-w-lg mx-auto lg:mx-0">
            Lorem ipsum dolor sit amet consectetur. Id tempus enim nisl lorem id
            morbi vitae. Vitae viverra sed nam non mi elementum. Quam vitae nisl
            suspendisse proin ultricies tur.
          </p>

          {/* Follow Button with image at the END */}
          <button
            className="bg-white text-pink-500 font-bold text-base px-8 py-3 mb-8 mt-1 rounded-full flex items-center gap-3 shadow-lg transition duration-300 hover:bg-pink-50 mx-auto lg:mx-0"
            onClick={() => window.open('https://instagram.com', '_blank')}
          >
            Follow Us
            <img
              src={vectorImage}
              alt="Follow Icon"
              className="w-5 h-5 object-contain"
            />
          </button>
        </div>

        {/* Image */}
        <div className="flex-1 flex justify-center lg:justify-end relative mt-6 lg:mt-0">
          <img
            src={frameImage}
            alt="Products"
            className="w-64 md:w-96 lg:w-[680px] h-auto object-contain drop-shadow-xl relative -top-[50px] md:-top-[100px] animate-float"
          />
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
