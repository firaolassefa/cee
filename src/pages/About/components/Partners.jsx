import React from "react";

const PartnersSection = () => {
  return (
    <section className="container mx-auto px-4 py-16 text-center">
      <h2 className="text-3xl font-bold text-gray-800 mb-12">Our Partners</h2>
      <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 opacity-60">
        <span className="text-xl font-light text-gray-500 hover:text-gray-800 transition-colors">NATRUE</span>
        <span className="text-xl font-light text-gray-500 hover:text-gray-800 transition-colors">ECOCERT</span>
        <span className="text-xl font-light text-gray-500 hover:text-gray-800 transition-colors">PETA</span>
        <span className="text-xl font-light text-gray-500 hover:text-gray-800 transition-colors">The Vegan Society</span>
        <span className="text-xl font-light text-gray-500 hover:text-gray-800 transition-colors">Leaping Bunny</span>
      </div>
      <p className="mt-8 text-lg text-gray-500">Certified by our 1,000+ top scientists</p>
    </section>
  );
};

export default PartnersSection;
