import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  FaHome, 
  FaUser, 
  FaAppleAlt, 
  FaPhoneAlt, 
  FaShoppingCart, 
  FaUserCircle, 
  FaBars, 
  FaTimes,
  FaBookMedical,
  FaMedkit,
  FaHospital,
  FaHeartbeat
} from 'react-icons/fa';
import { GiMedicinePills, GiHealthPotion } from 'react-icons/gi';

const Navbar = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [cartItems] = useState(3);
  const [isScrolled, setIsScrolled] = useState(false);

  // Function to check if a nav item is active
  const isActive = (path) => {
    // Special case for home page
    if (path === '/' && location.pathname === '/') return true;
    // For other paths, check if the current path starts with the nav item path
    // and the path is not just '/' to avoid false matches
    return location.pathname.startsWith(path) && path !== '/';
  };

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMobileMenuOpen && !event.target.closest('.mobile-menu-container')) {
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isMobileMenuOpen]);

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/', icon: <FaHome /> },
    { name: 'About Us', path: '/about', icon: <FaUser /> },
    { name: 'Products', path: '/products', icon: <GiMedicinePills /> },
    { name: 'Hospital', path: '/hospital', icon: <FaHospital /> },
    { name: 'Diet Plans', path: '/diet-plans', icon: <FaAppleAlt /> },
    { name: 'E-Books', path: '/ebooks', icon: <FaBookMedical /> },
    { name: 'Contact', path: '/contact', icon: <FaPhoneAlt /> },
  ];

  return (
    <>
      <nav className={`bg-gradient-to-r from-teal-700 via-emerald-700 to-teal-800 text-white shadow-2xl sticky top-0 z-50 backdrop-blur-lg transition-all duration-300 ${
        isScrolled ? 'bg-opacity-95 shadow-lg' : 'bg-opacity-90'
      }`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            
            {/* Logo Section */}
            <div className="flex items-center space-x-3 sm:space-x-4">
              <Link to="/" className="flex items-center space-x-2 sm:space-x-4" onClick={() => setIsMobileMenuOpen(false)}>
                <div className="bg-white p-2 sm:p-3 rounded-xl sm:rounded-2xl shadow-lg">
                  <div className="h-10 w-10 sm:h-12 sm:w-12 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-lg sm:rounded-xl flex items-center justify-center">
                    <FaHeartbeat className="text-xl sm:text-2xl text-white" />
                  </div>
                </div>
                <div className="hidden xs:block">
                  <h1 className="text-lg sm:text-xl lg:text-2xl font-bold tracking-tight bg-gradient-to-r from-white to-teal-200 bg-clip-text text-transparent">
                    MedCare Platform
                  </h1>
                  <p className="text-xs text-teal-200 font-medium hidden sm:block">Trusted Healthcare Solutions</p>
                  <p className="text-xs text-teal-200 font-medium sm:hidden">Healthcare Solutions</p>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-1 xl:space-x-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`flex items-center space-x-1 xl:space-x-2 group px-3 xl:px-4 py-2 rounded-lg xl:rounded-xl transition-all duration-300 min-w-[80px] xl:min-w-[100px] justify-center ${
                    isActive(link.path) 
                      ? 'bg-white/20 text-white' 
                      : 'hover:bg-white/10 text-white/90 hover:text-white'
                  }`}
                >
                  <span className="text-lg opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-transform">
                    {link.icon}
                  </span>
                  <span className={`font-semibold text-sm transition-colors whitespace-nowrap ${
                    isActive(link.path) ? 'text-white' : 'group-hover:text-teal-200'
                  }`}>
                    {link.name}
                  </span>
                  <div className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-teal-400 to-emerald-400 transition-transform duration-300 ${
                    isActive(link.path) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}></div>
                </Link>
              ))}
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-2 sm:space-x-3 md:space-x-4">
              
              {/* Cart Icon with Badge */}
              <Link 
                to="/cart" 
                className="relative group p-2 sm:p-3 rounded-lg sm:rounded-xl hover:bg-white/10 transition-all duration-300"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <FaShoppingCart className="text-lg sm:text-xl group-hover:scale-110 transition-transform" />
                {cartItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold h-5 w-5 sm:h-6 sm:w-6 rounded-full flex items-center justify-center animate-pulse shadow-lg">
                    {cartItems > 9 ? '9+' : cartItems}
                  </span>
                )}
                <div className="absolute top-full right-0 mt-2 w-48 bg-white text-gray-800 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50 hidden sm:block">
                  <div className="p-4">
                    <div className="text-center mb-2">
                      <span className="font-bold text-teal-600">{cartItems} items in cart</span>
                    </div>
                    <Link to="/cart" className="block w-full bg-gradient-to-r from-teal-500 to-emerald-500 text-white text-center py-2 rounded-lg hover:opacity-90 transition-opacity">
                      View Cart
                    </Link>
                  </div>
                </div>
              </Link>

              {/* Login/Profile - Hidden on extra small screens */}
              <div className="hidden xs:block relative group">
                <Link to="/login">
                  <button className="flex items-center space-x-2 sm:space-x-3 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 px-3 sm:px-4 py-2 sm:py-3 rounded-lg sm:rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group">
                    <FaUserCircle className="text-lg sm:text-xl group-hover:scale-110 transition-transform" />
                    <span className="font-bold text-sm sm:text-base whitespace-nowrap">Login</span>
                  </button>
                </Link>
                
                {/* Profile Dropdown */}
                <div className="absolute right-0 top-full mt-2 w-56 bg-white/95 backdrop-blur-lg text-gray-800 rounded-2xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 border border-teal-100 z-50">
                  <div className="p-4">
                    <div className="text-center mb-4">
                      <div className="bg-gradient-to-r from-teal-100 to-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2">
                        <FaUserCircle className="text-3xl text-teal-600" />
                      </div>
                      <h4 className="font-bold text-gray-800">Welcome Guest</h4>
                      <p className="text-sm text-gray-600">Login to access all features</p>
                    </div>
                    <div className="space-y-2">
                      <Link to="/login" className="flex items-center space-x-3 p-3 hover:bg-teal-50 rounded-xl transition-colors border border-gray-100 hover:border-teal-200">
                        <span className="text-lg">👤</span>
                        <span className="font-medium text-gray-700">Login to Account</span>
                      </Link>
                      <Link to="/register" className="flex items-center space-x-3 p-3 hover:bg-teal-50 rounded-xl transition-colors border border-gray-100 hover:border-teal-200">
                        <span className="text-lg">📝</span>
                        <span className="font-medium text-gray-700">Create New Account</span>
                      </Link>
                      <Link to="/profile" className="flex items-center space-x-3 p-3 hover:bg-teal-50 rounded-xl transition-colors border border-gray-100 hover:border-teal-200">
                        <span className="text-lg">⚙️</span>
                        <span className="font-medium text-gray-700">My Profile</span>
                      </Link>
                      <Link to="/orders" className="flex items-center space-x-3 p-3 hover:bg-teal-50 rounded-xl transition-colors border border-gray-100 hover:border-teal-200">
                        <span className="text-lg">📦</span>
                        <span className="font-medium text-gray-700">My Orders</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mobile Menu Button */}
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden text-xl sm:text-2xl p-2 rounded-lg hover:bg-white/10 transition-colors mobile-menu-container"
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              >
                {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
              </button>
            </div>
          </div>

          {/* Animated Underline */}
          <div className="h-1 bg-gradient-to-r from-teal-400 via-emerald-400 to-teal-400 animate-gradient-x"></div>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden absolute top-full left-0 right-0 bg-gradient-to-b from-teal-800 to-emerald-900 backdrop-blur-lg transition-all duration-500 overflow-hidden z-40 mobile-menu-container ${
          isMobileMenuOpen ? 'max-h-[90vh] opacity-100 shadow-2xl' : 'max-h-0 opacity-0'
        }`}>
          <div className="container mx-auto px-4 py-4 sm:py-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center space-x-3 sm:space-x-4 p-3 sm:p-4 rounded-xl hover:bg-white/10 transition-all duration-300 group"
                >
                  <div className="bg-white/20 p-2 sm:p-3 rounded-lg sm:rounded-xl group-hover:bg-white/30 transition-colors">
                    <span className="text-lg sm:text-xl">{link.icon}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-base sm:text-lg group-hover:text-teal-200">
                      {link.name}
                    </span>
                  </div>
                </Link>
              ))}
              
              {/* Additional Mobile Actions */}
              <div className="col-span-full mt-3 sm:mt-4 space-y-3 sm:space-y-4">
                <Link 
                  to="/cart"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between p-3 sm:p-4 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <div className="flex items-center space-x-3 sm:space-x-4">
                    <FaShoppingCart className="text-lg sm:text-xl" />
                    <span className="font-semibold text-base sm:text-lg">Shopping Cart</span>
                  </div>
                  {cartItems > 0 && (
                    <span className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-2 sm:px-3 py-1 rounded-full text-sm font-bold">
                      {cartItems > 9 ? '9+' : cartItems} items
                    </span>
                  )}
                </Link>
                
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  <Link 
                    to="/login"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white text-center py-3 rounded-xl font-bold hover:opacity-90 transition-opacity text-sm sm:text-base"
                  >
                    Login
                  </Link>
                  <Link 
                    to="/register"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="bg-white/20 text-white text-center py-3 rounded-xl font-bold hover:bg-white/30 transition-colors text-sm sm:text-base"
                  >
                    Register
                  </Link>
                </div>
              </div>
            </div>
            
            {/* Emergency Contact in Mobile Menu */}
            <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-gradient-to-r from-red-600/20 to-pink-600/20 rounded-xl sm:rounded-2xl border border-red-300/30">
              <div className="flex items-center space-x-3">
                <div className="bg-red-500/20 p-2 sm:p-3 rounded-lg sm:rounded-xl">
                  <FaPhoneAlt className="text-red-300 text-lg sm:text-xl" />
                </div>
                <div>
                  <p className="text-xs sm:text-sm text-red-100">24/7 Emergency</p>
                  <p className="font-bold text-white text-sm sm:text-base">+91 98765 43210</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Overlay for mobile menu */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Styles for animations */}
      <style jsx>{`
        @keyframes gradient-x {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 3s ease infinite;
        }
        
        /* Custom breakpoint for extra small screens */
        @media (min-width: 475px) {
          .xs\\:block {
            display: block !important;
          }
        }
        
        /* Smooth scroll */
        html {
          scroll-behavior: smooth;
        }
        
        /* Prevent body scroll when mobile menu is open */
        body.mobile-menu-open {
          overflow: hidden;
        }
      `}</style>
    </>
  );
};

export default Navbar;