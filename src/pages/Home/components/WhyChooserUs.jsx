// src/pages/Home/components/WhyChooseUs.jsx
import React from "react";
// Assuming these paths are correct
import leftImage from "../../../assets/img/left.png";
import rightImage from "../../../assets/img/right.png";
import { TbBackground } from "react-icons/tb";

// Product data array for a dynamic list
const reasons = [
  { letter: "C", title: "CLASSY", text: "Lorem ipsum dolor sit amet consectetur adipiscing elit.", positionClass: "lg:top-[-50px] lg:left-[-240px]" },
  { letter: "E", title: "ELEGANT", text: "Lorem ipsum dolor sit amet consectetur adipiscing elit.", positionClass: "lg:top-[-120px] lg:right-[-240px]" },
  { letter: "E", title: "ESSENCE", text: "Lorem ipsum dolor sit amet consectetur adipiscing elit.", positionClass: "lg:bottom-[-55px] lg:left-[-240px]" },
  { letter: "N", title: "NATURAL", text: "Lorem ipsum dolor sit amet consectetur adipiscing elit.", positionClass: "lg:bottom-[-1/10px] lg:right-[-200px]" },
];

// ReasonCard component
const ReasonCard = ({ letter, title, text, className }) => (
  // Key change: 'relative' positioning is default for stacking on mobile. 
  // 'className' is used to apply 'absolute' positioning ONLY on large screens.
  <div className={`relative bg-white rounded-2xl p-6 shadow-xl border border-gray-100 w-full mx-auto sm:w-80 text-left transition-shadow duration-300 hover:shadow-2xl ${className}`}>
    <h3 className="text-4xl m-0 text-black opacity-100 float-left pr-">{letter}</h3>
    <div className="ml-14">
      <p className="font-bold my-1 text-black">{title}</p>
      <p className="text-xs text-gray-500 leading-relaxed">{text}</p>
    </div>
  </div>
);

const WhyChooseUs = () => (
  // Key change: Adjusted padding for mobile (py-16) and a generic background color
  <section className="relative py-16 lg:py-48 bg-pink-50/70 overflow-hidden font-serif">
    
    {/* Decorative Images: Hidden on small screens (hidden lg:block) */}
    <img 
      src={leftImage} 
      alt="Decorative Background Image Left" 
      className="absolute top-[-50px] left-0 w-64 h-auto opacity-80 hidden lg:block rotate-[-10deg] object-contain" 
    />
    <img 
      src={rightImage} 
      alt="Decorative Background Image Right" 
      className="absolute bottom-[-50px] right-0 w-72 h-auto opacity-80 hidden lg:block rotate-[10deg] object-contain" 
    />

    <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
      {/* Circle Area: Made smaller and responsive (w-64 h-64 on mobile) */}
      <div className="relative w-64 h-64 md:w-96 md:h-96 mx-auto mb-16 lg:mb-0">
        
        {/* Responsive Concentric Circles */}
        <div className="absolute top-0 left-0 w-full h-full border border-black rounded-full scale-100"></div>
        <div className="absolute top-4 left-4 w-56 h-56 md:top-8 md:left-8 md:w-80 md:h-80 border border-black rounded-full scale-100"></div>
        
        {/* Inner Circle Content */}
        <div className="absolute top-8 left-8 w-48 h-48 md:top-16 md:left-16 md:w-64 md:h-64 bg-white border border-black rounded-full flex flex-col items-center justify-center">
          {/* Responsive text size to prevent overflow on mobile */}
          <h2 className="text-3xl md:text-5xl font-bold text-black-700 font-serif whitespace-nowrap">Why Choose</h2>
          <h2 className="text-3xl md:text-5xl font-bold text--700 font-serif whitespace-nowrap">Us?</h2>
        </div>

        {/* 1. Desktop (lg) Absolute Positioned Cards */}
        {/* These cards are HIDDEN on mobile and only appear on large screens (lg) */}
        <div className="hidden lg:block">
          {reasons.map((reason, index) => (
            <ReasonCard 
              key={index}
              letter={reason.letter} 
              title={reason.title} 
              text={reason.text} 
              className={`absolute ${reason.positionClass} w-80`} // Ensure absolute positioning on desktop
            />
          ))}
        </div>
      </div>
      
      {/* 2. Mobile (sm, md) Stacked Cards */}
      {/* These cards are HIDDEN on large screens and appear stacked on mobile/tablet */}
      <div className="lg:hidden mt-8 space-y-8">
        {reasons.map((reason, index) => (
          <ReasonCard 
            key={index}
            letter={reason.letter} 
            title={reason.title} 
            text={reason.text} 
            // 'mb-8' and 'w-full' ensure they stack nicely
            className="mb-8 w-full" 
          />
        ))}
      </div>

    </div>
  </section>
);

export default WhyChooseUs;