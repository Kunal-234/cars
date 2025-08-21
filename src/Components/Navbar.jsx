
import React, { useState } from "react";
import {  Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import logo from '../images/logo.png';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <nav className="px-8 pt-2  relative z-50 font-audiowide">
        <div className="flex justify-between items-center">
          <div  className="text-white h-18 w-18 ">
           <img src={logo} alt="Logo"className="md:h-8 h-7 md:mx-16 my-4" />
          </div>
          <div className="hidden md:flex space-x-4 bg-white/10 backdrop-blur-3xl py-0.5  px-10 rounded-full">
         
            <Link to="/" className="text-white relative inline-block group px-4 ps-6 pt-2 rounded">
              Home
              <span className="absolute left-0 bottom-[3px] h-0.5 w-0 bg-white transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link to="/whychooseus" className="text-white relative inline-block group px-4 pt-2 rounded">
              Why Choose Us
              <span className="absolute left-0 bottom-[3px] h-0.5 w-0 bg-white transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link to="/store" className="text-white relative inline-block group px-4 pt-2 rounded">
              Store
              <span className="absolute left-0 bottom-[3px] h-0.5 w-0 bg-white transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link to="/booking" className="text-white relative inline-block group px-4 pt-2 rounded">
              Booking
              <span className="absolute left-0 bottom-[3px] h-0.5 w-0 bg-white transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link to="/about-us" className="text-white relative inline-block group px-4 pt-2 rounded">
              About us
              <span className="absolute left-0 bottom-[3px] h-0.5 w-0 bg-white transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link to="/contact-us" className="text-white relative inline-block group px-4 pe-6 py-2 rounded">
              Contact us
              <span className="absolute left-0 bottom-[3px] h-0.5 w-0 bg-white transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link to="/register" 
            className="text-white relative inline-block group px-8  py-2 rounded-full bg-gradient-to-r  from-[#FF465F] via-[#FF465F] to-[#fd8181]  hover:bg-[#FF465F]/80">
              Register
              {/* <span className="absolute left-0 bottom-[3px] h-0.5 w-0 bg-white transition-all duration-300 group-hover:w-full"></span> */}
            </Link>
          {/* <div className="hidden md:block">
            <Link to="/" className="text-white bg-transparent rounded-full">
              Login
            </Link>
          </div> */}
          </div>
          <div className="md:hidden">
            <button onClick={handleToggle} className="text-white ">
              <div
                className={`transform transition-transform duration-500 z-40 ${
                  isMobileMenuOpen ? "rotate-[360deg]" : "rotate-[180deg]"
                }`}
              >
                {isMobileMenuOpen ? <X size={30} /> : <Menu size={30} />}
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile view */}
      <div
        className={`${
          isMobileMenuOpen ? "block" : "hidden"
        } fixed top-2 pt-15 right-4 bg-white/5 w-64 py-4 rounded-md shadow-2xl z-30`}
      >
        <div className="flex flex-col items-center font-audiowide backdrop-blur-sm text-center text-white space-y-4 px-4 py-2">
          <Link to="/" className="text-white px-4 py-2 rounded w-full">
            Home
          </Link>
          <Link to="/whychooseus" className="text-white px-4 py-2 rounded w-full">
            Why Choose Us
          </Link>
          <Link to="/store" className="text-white px-4 py-2 rounded w-full">
            Store
          </Link>
          <Link to="/booking" className="text-white px-4 py-2 rounded w-full">
            Booking
          </Link>
          <Link to="/about-us" className="text-white px-4 py-2 rounded w-full">
            About Us
          </Link>
          <Link to="/contact-us" className="text-white px-4 py-2 rounded w-full">
            Contact Us
          </Link>
          <Link to="/register" className="w-full bg-[#FF465F]/80 text-white px-4 py-2 rounded">
            Register
          </Link>
        </div>
      </div>
    </>
  );
}
