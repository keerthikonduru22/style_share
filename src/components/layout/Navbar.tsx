import React, { useState } from 'react';
import { Search, Home, User, Bell, Menu, X, PlusSquare } from 'lucide-react';
import { Link } from '../ui/Link';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="font-bold text-xl tracking-tight text-black">
              OOTD
            </Link>
          </div>

          {/* Search Bar - Hidden on mobile */}
          <div className="hidden md:block flex-1 max-w-md mx-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg bg-gray-50 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:bg-white"
                placeholder="Search outfits, brands, users..."
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/" className="p-1 rounded-lg text-gray-600 hover:text-black hover:bg-gray-100">
              <Home className="h-6 w-6" />
            </Link>
            <Link to="/create" className="p-1 rounded-lg text-gray-600 hover:text-black hover:bg-gray-100">
              <PlusSquare className="h-6 w-6" />
            </Link>
            <Link to="/notifications" className="p-1 rounded-lg text-gray-600 hover:text-black hover:bg-gray-100 relative">
              <Bell className="h-6 w-6" />
              <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
            </Link>
            <Link to="/profile" className="p-1 rounded-lg text-gray-600 hover:text-black hover:bg-gray-100">
              <User className="h-6 w-6" />
            </Link>
            <Link to="/login" className="p-1 rounded-lg text-blue-600 hover:text-black hover:bg-blue-100">Login</Link>
            <Link to="/signup" className="p-1 rounded-lg text-green-600 hover:text-black hover:bg-green-100">Sign Up</Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-500 hover:text-black hover:bg-gray-100 focus:outline-none"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? (
                <X className="block h-6 w-6" />
              ) : (
                <Menu className="block h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu, show/hide based on menu state */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <div className="p-3">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type="text"
                  className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg bg-gray-50 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:bg-white"
                  placeholder="Search outfits, brands, users..."
                />
              </div>
            </div>
            <Link to="/" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-black hover:bg-gray-50">
              <div className="flex items-center">
                <Home className="h-5 w-5 mr-2" />
                Home
              </div>
            </Link>
            <Link to="/create" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-black hover:bg-gray-50">
              <div className="flex items-center">
                <PlusSquare className="h-5 w-5 mr-2" />
                Create Post
              </div>
            </Link>
            <Link to="/notifications" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-black hover:bg-gray-50">
              <div className="flex items-center">
                <Bell className="h-5 w-5 mr-2" />
                Notifications
                <span className="ml-2 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white bg-red-500 rounded-full">3</span>
              </div>
            </Link>
            <Link to="/profile" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-black hover:bg-gray-50">
              <div className="flex items-center">
                <User className="h-5 w-5 mr-2" />
                Profile
              </div>
            </Link>
            <Link to="/login" className="block px-3 py-2 rounded-md text-base font-medium text-blue-600 hover:text-black hover:bg-blue-50">Login</Link>
            <Link to="/signup" className="block px-3 py-2 rounded-md text-base font-medium text-green-600 hover:text-black hover:bg-green-50">Sign Up</Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;