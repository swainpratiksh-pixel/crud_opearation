import React from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center">
            <span className="text-xl font-bold text-blue-600">MyLogo</span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-8 items-center">
            <NavLink to="/" className="text-gray-700 hover:text-blue-600 font-medium">
              Home
            </NavLink>
            <NavLink to="/about" className="text-gray-700 hover:text-blue-600 font-medium">
              About
            </NavLink>
            <NavLink to="/contact" className="text-gray-700 hover:text-blue-600 font-medium">
              contact
            </NavLink>
            <NavLink to="/help" className="text-gray-700 hover:text-blue-600 font-medium">
              help
            </NavLink>
          </div>

          {/* Button Section */}
          <div className="hidden md:flex items-center">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
              <Link to={"/login"}>Sign Up</Link>
            </button>
          </div>

          {/* Mobile Menu Icon (UI only, no JS functionality) */}
          <div className="flex md:hidden items-center">
            <button className="text-gray-700 hover:text-blue-600 focus:outline-none">
              ☰
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
