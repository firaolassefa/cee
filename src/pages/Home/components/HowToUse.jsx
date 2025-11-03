import React from "react";
// Image import for the right-side visual
import HowToUseImg from '../../../assets/img/how.png';

// SVG for the Play icon
const PlayIcon = () => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className="w-5 h-5 ml-2"
  >
    <path 
      fillRule="evenodd" 
      d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 20.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z" 
      clipRule="evenodd" 
    />
  </svg>
);

const HowToUse = () => {
  const textPink = "text-[#FF6BBB]";

  return (
    <section className="py-12 md:py-24 bg-white font-serif relative overflow-hidden">
      
      {/* Pink Background Gradient (Desktop Only) */}
      {/* The w-1/2 ensures it only covers the right half on desktop */}
      <div className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-pink-50/70 to-white hidden lg:block z-0"></div>
      
      <div className="max-w-7xl mx-auto px-5 relative z-10">
        {/* Responsive Flex Container: stacks on mobile (col-reverse) and shows side-by-side on desktop (lg:flex-row) */}
        <div className="flex flex-col-reverse lg:flex-row items-center gap-10 lg:gap-16">
          
          {/* Left Side - Text Content */}
          <div className="flex-1 text-center lg:text-left pt-6 lg:pt-0">
            {/* Reduced mb for better flow on mobile */}
            <h2 className="text-3xl md:text-4xl font-medium text-black mb-4 font-serif">How to use?</h2>

            {/* List content section - adjusted for better mobile readability */}
            {/* The list uses space-y-3 for vertical padding */}
            <ol className="list-none pl-0 text-lg md:text-xl text-gray-700 leading-relaxed space-y-3 mb-6">
              <li>1. Cleanse your skin thoroughly.</li>
              <li>
                2. Apply <strong className="font-semibold" style={{ color: '#FF6BBB' }}>[Product Name]</strong> evenly to your face and neck.
              </li>
              <li>3. Use morning and night for best results.</li>
            </ol>
            
            <p className="text-base md:text-lg text-gray-700 mb-8">Watch Step-by-step video.</p>

            {/* Watch Video Button */}
            <button className="flex items-center justify-center mx-auto lg:mx-0 bg-white border border-transparent text-[#FF6BBB] px-8 md:px-10 py-3 rounded-full text-lg font-medium cursor-pointer transition duration-300 shadow-md ring-2 ring-[#FF6BBB] hover:bg-pink-50">
              Watch Video
              <PlayIcon />
            </button>
          </div>

          {/* Right Side - Image */}
          <div className="flex-1 flex justify-center w-full">
            {/* The image takes full width on mobile (w-full max-w-md) and scales down slightly on desktop (lg:max-w-lg) */}
            <img 
              src={HowToUseImg} 
              alt="Woman applying the product to her face and neck" 
              className="w-full max-w-md lg:max-w-lg object-cover shadow-xl lg:shadow-none"
              // Adjust image height for mobile view vs desktop view
              style={{ maxHeight: '450px', objectPosition: 'center top' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowToUse;