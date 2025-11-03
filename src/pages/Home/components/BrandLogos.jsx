import React from "react";
import BrandLogoImg from '../../../assets/Section.png'; 

const logos = [
  { src: BrandLogoImg, alt: "Brand Logo 1" },
  { src: BrandLogoImg, alt: "Brand Logo 2" },
  { src: BrandLogoImg, alt: "Brand Logo 3" },
  { src: BrandLogoImg, alt: "Brand Logo 4" },
  { src: BrandLogoImg, alt: "Brand Logo 5" },
  { src: BrandLogoImg, alt: "Brand Logo 6" },
  { src: BrandLogoImg, alt: "Brand Logo 7" },
];

const LogoList = () => (
  <>
    {logos.map((logo, index) => (
      <div
        key={index}
        style={{
          flexShrink: 0,
          height: "6rem",
          display: "flex",
          alignItems: "center",
          margin: "0 2.5rem",
          transition: "transform 0.3s",
        }}
        className="hover-scale"
      >
        <img
          src={logo.src}
          alt={logo.alt}
          style={{
            maxHeight: "100%",
            width: "auto",
            objectFit: "contain",
            opacity: 0.8,
            transition: "opacity 0.3s, transform 0.3s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = "1";
            e.currentTarget.parentElement.style.transform = "scale(1.05)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = "0.8";
            e.currentTarget.parentElement.style.transform = "scale(1)";
          }}
        />
      </div>
    ))}
  </>
);

const BrandLogos = () => {
  const trackStyle = {
    display: "flex",
    width: "300%",
    animation: "scroll 40s linear infinite",
  };

  const containerStyle = {
    position: "relative",
    padding: "3rem 0",
    background: "#fff",
    overflow: "hidden",
  };

  const gradientStyle = {
    position: "absolute",
    inset: 0,
    pointerEvents: "none",
    background:
      "linear-gradient(to right, #FFEDF6 0%, rgba(255, 255, 255, 0.9) 2%, rgba(255, 255, 255, 0) 10%, rgba(255, 255, 255, 0) 90%, rgba(255, 255, 255, 0.9) 98%, #FFEDF6 100%)",
  };

  return (
    <section style={containerStyle}>
      <style>
        {`
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-33.3333%); }
          }

          /* Mobile responsive */
          @media (max-width: 768px) {
            .hover-scale {
              margin: 0 1rem !important; /* smaller spacing */
            }

            img {
              max-height: 4rem !important; /* smaller logos on mobile */
            }
          }
        `}
      </style>

      <div style={trackStyle}>
        <LogoList />
        <LogoList />
        <LogoList />
      </div>

      <div style={gradientStyle}></div>
    </section>
  );
};

export default BrandLogos;
