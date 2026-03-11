import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Car, Menu, X, LogIn } from "lucide-react";

const Nav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 text-gray-800">
            <Car className="h-8 w-8" />
            <span className="text-xl font-bold">AutoRent</span>
          </Link>

          {/* Desktop menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-blue-700">Home</Link>
            <Link to="#" className="text-gray-700 hover:text-blue-700">Cars</Link>
            <Link to="#" className="text-gray-700 hover:text-blue-700">About</Link>
            <Link to="#" className="text-gray-700 hover:text-blue-700">Contact</Link>
          </div>

          {/* Desktop auth buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              to="/login"
              className="py-1 px-2 flex items-center gap-2 rounded-sm hover:bg-gray-200"
            >
              <LogIn className="h-4 w-4" />
              Login
            </Link>

            <Link
              to="/register"
              className="rounded-sm py-1 px-3 bg-blue-500 text-white hover:bg-blue-700"
            >
              Sign Up
            </Link>
          </div>

          {/* Mobile button */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t pt-4 pb-4 space-y-4">

            <Link
              to="/"
              className="block px-3 text-gray-700 hover:text-blue-700"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>

            <Link
              to="#"
              className="block px-3 text-gray-700 hover:text-blue-700"
              onClick={() => setIsMenuOpen(false)}
            >
              Cars
            </Link>

            <Link
              to="#"
              className="block px-3 text-gray-700 hover:text-blue-700"
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </Link>

            <Link
              to="#"
              className="block px-3 text-gray-700 hover:text-blue-700"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>

            {/* login signup */}
            <div className="flex items-center space-x-4 px-3 pt-3 border-t">

              <Link
                to="/login"
                className="py-1 px-2 flex items-center gap-2 rounded-sm hover:bg-gray-200"
              >
                <LogIn className="h-4 w-4" />
                Login
              </Link>

              <Link
                to="/register"
                className="rounded-sm py-1 px-3 bg-blue-500 text-white hover:bg-blue-700"
              >
                Sign Up
              </Link>

            </div>

          </div>
        )}
      </div>
    </nav>
  );
};

export default Nav;