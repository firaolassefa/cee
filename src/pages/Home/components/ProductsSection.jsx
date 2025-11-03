import React, { useState, useEffect } from "react";
import MainProduct from '../../../assets/mockup.png';         
import SideJarLeft from '../../../assets/p 4.png';           
import SideJarRight from '../../../assets/p 2.png';          
import ProductBoxLeft from '../../../assets/ww 1.png';         
import ProductBoxRight from '../../../assets/ww 2.png';       
import heroBgImage from "../../../assets/img/hero/Untitled.png";


// --- Helper Component for the "Luxurious Beauty" text box (Top Right) ---
const DetailsBox = () => (
    <div className="absolute top-1/2 right-10 transform -translate-y-[40%] w-full max-w-xs p-3 pt-10 text-left z-20">
        <h3 className="text-xl font-semibold mb-2 text-black">Luxurious Beauty</h3>
        <p className="text-sm text-gray-700 leading-relaxed mb-4">
            Lorem ipsum dolor sit amet, consectetur
            <br />
            adipiscing elit.
        </p>
        <a href="#" className="text-[#FF6BBB] text-sm font-medium flex items-center hover:underline ">
            Show Details
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 ml-1">
                <path fillRule="evenodd" d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z" clipRule="evenodd" />
            </svg>
        </a>
    </div>
);


// --- Single Central Product Component (The ONLY part that slides) ---
const CentralProductSlide = ({ id }) => {
    let productSrc;
    let productAlt;
    let productClass = "w-32 md:w-40 lg:w-48 drop-shadow-2xl self-end ";
    
    if (id === 0) {
        productSrc = MainProduct; 
        productAlt = "Main Cleansing Cream Product";
        productClass += "animate-float"; 
    } else if (id === 1) {
        productSrc = SideJarLeft; 
        productAlt = "Alternative Side Jar Product";
        productClass += "animate-float-slow"; 
    } else {
        productSrc = ProductBoxRight; 
        productAlt = "Product Box as Central Display";
    }

    return (
        <img 
            src={productSrc} 
            alt={productAlt} 
            className={productClass} 
        />
    );
};


// --- Main Component ---
const ProductsSection = () => {
    const totalSlides = 3; 
    const SLIDE_DURATION = 1500; 
    const [activeSlide, setActiveSlide] = useState(0);

    useEffect(() => {
        const slideInterval = setInterval(() => {
            setActiveSlide(prevSlide => (prevSlide + 1) % totalSlides);
        }, SLIDE_DURATION); 

        return () => clearInterval(slideInterval);
    }, [totalSlides]); 

    const slideWidth = 100 / totalSlides;

    return (
        <section className="relative py-20 min-h-[90vh] flex items-center overflow-hidden">
            
            {/* Background Layers */}
            <div 
                className="absolute inset-0 pointer-events-none"
                style={{ 
                    backgroundImage: `url(${heroBgImage})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    opacity: 0.85, 
                }}
            >
                <div 
                    className="absolute inset-0"
                    style={{
                        filter: 'blur(5px)',
                        background: 'radial-gradient(ellipse at center, #FFEDF699 0%, #FFFFFFB3 100%)',
                    }}
                ></div>
            </div>

            <div className="max-w-7xl mx-auto px-5 relative z-10 w-full">
                
                {/* Top Text Content */}
                <div className="text-center max-w-4xl mx-auto mb-10">
                    <h2 className="text-3xl md:text-5xl font-extrabold text-black mb-6 font-serif tracking-tight">
                        Luxurious Beauty Products Tailored <br className="hidden md:inline"/> to Every Skin Type and Concern
                    </h2>
                    <p className="text-sm md:text-base leading-relaxed text-gray-600 max-w-2xl mx-auto">
                        Our Products combines the power of nature and science to deliver visible results. Crafted with the finest ingredients, it nourishes, hydrates, and rejuvenates your skin, leaving it soft, smooth, and radiant.
                    </p>
                </div>

                {/* Product Details Box */}
                <DetailsBox />

                {/* --- Visuals Container --- */}
                <div 
                    className="relative mt-16 md:mt-24 w-full h-[500px] flex justify-center items-end"
                >
                    
                    {/* Left Side Products */}
                    <div className="absolute left-0 md:left-10 lg:left-28 bottom-0 z-10 hidden sm:block">
                        <img src={ProductBoxLeft} alt="Product box behind jar" className="w-36 lg:w-48 -translate-x-12 translate-y-[-50px] opacity-100" />
                        <img src={SideJarLeft} alt="Side product jar" className="w-56 lg:w-72 absolute bottom-0 left-0 z-20 opacity-100" />
                    </div>
                    
                    {/* Right Side Products */}
                    <div className="absolute right-0 md:right-12 lg:right-28 bottom-0 z-10 hidden sm:block">
                        <img src={ProductBoxRight} alt="Product box background" className="w-36 lg:w-[200px] translate-x-[-70px] translate-y-[-60px] opacity-100 h-[250px]" />
                        <img src={SideJarRight} alt="Side product jar" className="w-56 lg:w-72 absolute bottom-0 right-0 z-20 opacity-100" />
                    </div>

                    <div className="relative z-30 self-end w-40 md:w-56 lg:w-64 h-full overflow-hidden">
                        <div 
                            className="flex h-full transition-transform duration-300 ease-in-out" 
                            style={{ 
                                width: `${totalSlides * 100}%`,
                                transform: `translateX(-${activeSlide * slideWidth}%)`
                            }}
                        >
                            {[...Array(totalSlides).keys()].map((index) => (
                                <div key={index} className="flex justify-center items-end" style={{ width: `${slideWidth}%` }}>
                                    <CentralProductSlide id={index} />
                                </div>
                            ))}
                        </div>
                    </div>
                    
                </div>

                {/* Carousel Dots */}
                <div className="flex justify-center space-x-2 mt-8 md:mt-16">
                    {[...Array(totalSlides).keys()].map((index) => (
                        <span 
                            key={index}
                            className={`w-2 h-2 rounded-full transition-colors duration-300 ${activeSlide === index ? 'bg-gray-900' : 'bg-gray-300'}`}
                        ></span>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProductsSection;
