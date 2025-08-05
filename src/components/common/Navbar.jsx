import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/login');
  };
  const handleworks = () => {
    navigate('/how-it-works');
  };
  const handlesupport = () => {
    navigate('/support');
  };
  const handleCalculator = () => {
    navigate('/roi-calculator');
  };
  const handleregister = () => {
    navigate('/register');
  };
  return (
    <nav className="bg-gradient-to-r from-gray-900 to-gray-800 shadow-lg py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo Section */}
        <div className="flex-shrink-0">
          <a href="/" className="flex items-center space-x-3">
            {/* Logo icon - green box with rounded corners */}
            <div className="w-8 h-8 bg-green-500 rounded-md flex items-center justify-center">
              <div className="w-5 h-5 bg-white rounded-sm opacity-90"></div>
            </div>
            <span className="text-gray-900 font-bold text-xl">ZeeroStock</span>
          </a>
        </div>

        {/* Navigation Links (Hidden on small screens, shown on medium and up) */}
        <div className="hidden md:flex space-x-8">
          <a href="/" className="text-white hover:text-green-300 text-sm font-medium transition-colors duration-200">
            Home
          </a>
          <a className="text-white hover:text-green-300 text-sm font-medium transition-colors duration-200" onClick={handleworks}>
            How it works
          </a>
          <a  className="text-white hover:text-green-300 text-sm font-medium transition-colors duration-200" onClick={handleClick}>
            For Seller's
          </a>
          <a className="text-white hover:text-green-300 text-sm font-medium transition-colors duration-200" onClick={handleClick}>
            For Buyer's
          </a>
          <a className="text-white hover:text-green-300 text-sm font-medium transition-colors duration-200" onClick={handleCalculator}>
            ROI Calculator
          </a>
          <a className="text-white hover:text-green-300 text-sm font-medium transition-colors duration-200" onClick={handlesupport}>
            Support
          </a>
        </div>

        {/* Auth Buttons (Hidden on small screens, shown on medium and up) */}
        <div className="hidden md:flex items-center space-x-4">
          <a
            className="inline-flex items-center justify-center px-6 py-2 border border-blue-400 text-sm font-medium rounded-md text-white hover:bg-blue-700 transition-colors duration-200 " onClick={handleClick}
          >
            Login
          </a>
          <a
            className="inline-flex items-center justify-center px-6 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-gray-900 hover:bg-green-600 transition-colors duration-200" onClick={handleregister}
          >
            Register
          </a>
        </div>

        {/* Mobile Menu Button (Shown on small screens, hidden on medium and up) */}
        <div className="md:hidden">
          <button
            type="button"
            className="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-green-300 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-green-500"
            aria-controls="mobile-menu"
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span className="sr-only">Open main menu</span>
            {/* Heroicon menu icon */}
            <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu (Hidden by default, will be shown with state management) */}
      {/* This section would typically be controlled by React state to toggle visibility */}
      <div className={`md:hidden ${isMobileMenuOpen ? 'block' : 'hidden'}`} id="mobile-menu">
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-blue-800">
          <a href="/" className="block px-3 py-2 rounded-md text-base font-medium text-white hover:text-green-300 hover:bg-blue-700">Home</a>
          <a href="/how-it-works" className="block px-3 py-2 rounded-md text-base font-medium text-white hover:text-green-300 hover:bg-blue-700">How it's work</a>
          <a href="/for-sellers" className="block px-3 py-2 rounded-md text-base font-medium text-white hover:text-green-300 hover:bg-blue-700">For Seller's</a>
          <a href="/for-buyers" className="block px-3 py-2 rounded-md text-base font-medium text-white hover:text-green-300 hover:bg-blue-700">For Buyer's</a>
          <a href="/support" className="block px-3 py-2 rounded-md text-base font-medium text-white hover:text-green-300 hover:bg-blue-700">Support</a>
          <a href="/login" className="block px-3 py-2 rounded-md text-base font-medium text-white hover:text-green-300 hover:bg-blue-700">Login</a>
          <a href="/register" className="block w-full text-center px-3 py-2 rounded-md text-base font-medium text-white bg-green-500 hover:bg-green-600 mt-2">Register</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;