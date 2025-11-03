import React from "react";
import HeroSection from "./components/Hero";
import BrandLogos from "./components/BrandLogos";
import ProductsSection from "./components/ProductsSection";
import WhyChooseUs from "./components/WhyChooserUs";
import HowToUse from "./components/HowToUse";
import Testimonials from "./components/Testimonials";
import Newsletter from "./components/NewsLetter";

const Home = () => {
  return (
    <>
      <HeroSection />
      <BrandLogos />
      <ProductsSection />
      <WhyChooseUs />
      <HowToUse />
      <Testimonials />
      <Newsletter />
    </>
  );
};

export default Home;
