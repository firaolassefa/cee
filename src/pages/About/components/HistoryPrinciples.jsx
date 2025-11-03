import React from "react";

const HistoryPrinciples = () => {
  return (
    <section className="container mx-auto px-4 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* History */}
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-6">History</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            CEEN Cosmetics was born from a passion for natural beauty and sustainability...
          </p>
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <img
              src="/images/history-woman.jpg"
              alt="History"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>

        {/* Principles */}
        <div className="flex flex-col justify-start">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Principles</h2>
            <p className="text-gray-600 leading-relaxed">
              Beauty without compromise. Premium, natural cosmetics that deliver results.
            </p>
            <ul className="mt-4 text-gray-700 space-y-1 font-medium">
              <li>• 100% Natural Ingredients</li>
              <li>• Cruelty-Free & Vegan</li>
              <li>• Sustainable Packaging</li>
              <li>• Ethical Sourcing</li>
              <li>• Community Focused</li>
            </ul>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-2xl mt-auto">
            <img
              src="/images/principles-woman.jpg"
              alt="Principles"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HistoryPrinciples;
