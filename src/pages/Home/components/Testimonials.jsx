import React from "react";

const Testimonials = () => {
  const reviews = [
    { name: "Maya L.", comment: "My skin feels so soft and radiant! I love CEEN!" },
    { name: "Sophia K.", comment: "Finally, a natural brand that actually works!" },
    { name: "Hanna G.", comment: "The best skincare experience I’ve ever had." },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-5 text-center">
        <h2 className="text-4xl font-bold mb-12"> Clients Testimonials </h2>
        <div className="grid md:grid-cols-3 gap-10">
          {reviews.map((r, i) => (
            <div key={i} className="p-8 border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition">
              <p className="text-gray-600 italic mb-5">“{r.comment}”</p>
              <h3 className="font-semibold text-[#FF6BBB]">{r.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
