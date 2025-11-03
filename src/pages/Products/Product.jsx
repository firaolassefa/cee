import React from "react";

// Simple Tailwind-based Button component
const Button = ({ children, className = "", ...props }) => (
  <button
    className={`px-4 py-2 rounded-md font-medium transition ${
      className || "bg-pink-500 text-white hover:bg-pink-600"
    }`}
    {...props}
  >
    {children}
  </button>
);

// Simple Card component
const Card = ({ children }) => (
  <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition">{children}</div>
);

const CardContent = ({ children }) => <div>{children}</div>;

export default function ProductsPage() {
  const cleanserProducts = [
    { name: "Product 1", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
    { name: "Product 2", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
    { name: "Product 3", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
  ];

  const antiAgingProducts = [
    { name: "Hyaluron Serum", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
    { name: "Retinol Serum", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
    { name: "Vitamin C Serum", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
  ];

  return (
    <div className="w-full font-sans">
      {/* Hero Section */}
      <section className="text-center py-20 bg-gradient-to-b from-pink-100 to-white">
        <h1 className="text-5xl font-bold mb-4">Products</h1>
        <div className="flex justify-center gap-6">
          <img src="/images/cleanser1.png" alt="Product" className="w-40" />
          <img src="/images/cleanser2.png" alt="Product" className="w-40" />
          <img src="/images/cleanser3.png" alt="Product" className="w-40" />
        </div>
      </section>

      {/* Cleanser Products */}
      <section className="py-16 text-center bg-pink-50">
        <h2 className="text-3xl font-bold mb-4">Cleanser Products</h2>
        <p className="max-w-2xl mx-auto mb-8 text-gray-600">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec
          ullamcorper mattis, pulvinar dapibus leo.
        </p>
        <div className="grid md:grid-cols-3 gap-6 px-6 md:px-20">
          {cleanserProducts.map((product, i) => (
            <Card key={i}>
              <CardContent>
                <img
                  src={`/images/product${i + 1}.png`}
                  alt={product.name}
                  className="mx-auto mb-4 w-32 h-32 object-cover"
                />
                <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{product.desc}</p>
                <Button className="bg-pink-500 text-white hover:bg-pink-600">Learn More</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Anti-Aging Products */}
      <section className="py-16 text-center bg-white">
        <h2 className="text-3xl font-bold mb-4">Anti-Aging Products</h2>
        <p className="max-w-2xl mx-auto mb-8 text-gray-600">
          Our CEEN Anti-Aging Set contains three of the most effective anti-aging products in a
          pleasant travel size.
        </p>
        <div className="grid md:grid-cols-3 gap-6 px-6 md:px-20">
          {antiAgingProducts.map((product, i) => (
            <Card key={i}>
              <CardContent>
                <img
                  src={`/images/antiaging${i + 1}.png`}
                  alt={product.name}
                  className="mx-auto mb-4 w-32 h-32 object-cover"
                />
                <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{product.desc}</p>
                <Button className="bg-pink-500 text-white hover:bg-pink-600">Learn More</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Cosmetics Section */}
      <section className="py-20 bg-pink-50 text-center">
        <h2 className="text-2xl font-semibold mb-6">Cosmetics That Really Work</h2>
        <div className="flex justify-center">
          <img
            src="/images/beforeafter.png"
            alt="Before After"
            className="rounded-2xl shadow-md w-3/4 md:w-1/2"
          />
        </div>
      </section>

      {/* Visit Store Section */}
      <section className="py-20 bg-gradient-to-r from-pink-300 to-pink-500 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Visit Our Store to Buy Beauty Products</h2>
        <p className="max-w-xl mx-auto mb-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce auctor pretium tellus vitae
          blandit.
        </p>
        <Button className="bg-white text-pink-600 font-semibold">View Our Store</Button>
      </section>

      {/* Join Community */}
      <section className="py-16 bg-pink-100 text-center">
        <h2 className="text-2xl font-bold mb-4">Join Our Beauty Community</h2>
        <p className="max-w-xl mx-auto mb-6 text-gray-700">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam vel dolor et urna mattis
          rutrum.
        </p>
        <Button className="bg-pink-500 hover:bg-pink-600 text-white">Follow Us</Button>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-sm text-gray-500 border-t">
        <p>© 2025 CEEN. All rights reserved.</p>
        <div className="flex justify-center gap-4 mt-2">
          <a href="#">Terms of Service</a>
          <a href="#">Privacy Policy</a>
        </div>
      </footer>
    </div>
  );
}
