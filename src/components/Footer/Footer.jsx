// src/components/Footer/Footer.jsx
import React from 'react';
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';
import logo from '../../assets/Asset.png'; // import your logo

const Footer = () => {
  const socialIconClass = "w-9 h-9 rounded-full bg-black/10 flex items-center justify-center text-black text-lg transition duration-300 hover:bg-black hover:text-white";

  return (
    <footer className="bg-gradient-to-t from-pink-50/70 to-white text-black py-10 md:py-16 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-5">
        {/* Top Footer: Links and Social */}
        <div className="flex flex-col md:flex-row justify-between items-start mb-10 md:mb-12">
          {/* Quick Links */}
          <div className="flex gap-8 md:gap-10 flex-wrap mb-6 md:mb-0 text-base font-medium">
            <a href="/" className="text-black hover:text-[#FF6BBB] transition-colors">Home</a>
            <a href="/about" className="text-black hover:text-[#FF6BBB] transition-colors">About Us</a>
            <a href="/products" className="text-black hover:text-[#FF6BBB] transition-colors">Products</a>
            <a href="/contact" className="text-black hover:text-[#FF6BBB] transition-colors">Contact Us</a>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4">
            <a href="#" className={socialIconClass}><FaFacebookF /></a>
            <a href="#" className={socialIconClass}><FaInstagram /></a>
            <a href="#" className={socialIconClass}><FaTwitter /></a>
            <a href="#" className={socialIconClass}><FaYoutube /></a>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center relative pt-5 border-t border-gray-200">
          {/* Logo at center */}
          <img src={logo} alt="CEEN Logo" className="w-16 h-16 object-contain mb-4" />

          {/* Left and Right text */}
          <div className="w-full flex justify-between text-xs text-gray-600">
            <div>© 2025 CEEN. All rights reserved.</div>
            <div className="flex gap-5">
              <a href="#" className="hover:underline">Terms of Service</a>
              <a href="#" className="hover:underline">Privacy Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
