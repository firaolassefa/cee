import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import logo from "../../assets/Asset.png"; // <-- your logo

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  // Active link class
  const activeClass = "text-[#FF6BB8] border-b-2 border-[#FF6BB8]";
  const linkClass =
    "text-gray-800 font-medium hover:text-[#FF6BB8] transition duration-200";

  return (
    <nav className="bg-white shadow-sm fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-5 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <img src={logo} alt="CEEN Logo" className="w-14 h-14 object-contain" />
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink
            to="/"
            onClick={closeMenu}
            className={({ isActive }) => (isActive ? `${linkClass} ${activeClass}` : linkClass)}
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            onClick={closeMenu}
            className={({ isActive }) => (isActive ? `${linkClass} ${activeClass}` : linkClass)}
          >
            About
          </NavLink>
          <NavLink
            to="/products"
            onClick={closeMenu}
            className={({ isActive }) => (isActive ? `${linkClass} ${activeClass}` : linkClass)}
          >
            Products
          </NavLink>
          <NavLink
            to="/contact"
            onClick={closeMenu}
            className={({ isActive }) => (isActive ? `${linkClass} ${activeClass}` : linkClass)}
          >
            Contact
          </NavLink>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-2xl text-gray-800 focus:outline-none"
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-sm">
          <div className="flex flex-col px-6 py-4 space-y-4">
            <NavLink
              to="/"
              onClick={closeMenu}
              className={({ isActive }) => (isActive ? `${linkClass} ${activeClass}` : linkClass)}
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              onClick={closeMenu}
              className={({ isActive }) => (isActive ? `${linkClass} ${activeClass}` : linkClass)}
            >
              About
            </NavLink>
            <NavLink
              to="/products"
              onClick={closeMenu}
              className={({ isActive }) => (isActive ? `${linkClass} ${activeClass}` : linkClass)}
            >
              Products
            </NavLink>
            <NavLink
              to="/contact"
              onClick={closeMenu}
              className={({ isActive }) => (isActive ? `${linkClass} ${activeClass}` : linkClass)}
            >
              Contact
            </NavLink>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
