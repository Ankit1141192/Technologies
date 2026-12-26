import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown, Globe, LogIn } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const services = [
    { id: 1, name: "Goods, Agriculture, local Transportation", href: "#goods" },
    { id: 2, name: "Local Professional Services", href: "#professional" },
    { id: 3, name: "Passenger Ride Booking", href: "#passenger" }
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          
          {/* Logo */}
          <div className="flex items-center space-x-3 cursor-pointer">
            <div className="w-11 h-11 bg-gradient-to-tr from-emerald-600 to-amber-500 rounded-full flex items-center justify-center text-white shadow-md">
              {/* Rural wheel/leaf icon */}
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v4h-2zm0 6h2v4h-2z" />
              </svg>
            </div>
            <div>
              <span className="text-xl font-bold text-slate-900 tracking-tight block">
                Har Gaon, Har Safar
              </span>
              <span className="text-xs text-amber-600 font-medium tracking-wide uppercase block -mt-1">
                Gaon Gaon Tak Transport
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <a href="#home" className="text-slate-700 hover:text-amber-600 font-medium transition-colors">
              Home
            </a>

            {/* Services Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className="flex items-center space-x-1 text-slate-700 hover:text-amber-600 font-medium transition-colors focus:outline-none"
              >
                <span>Services</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`} />
              </button>

              {isServicesOpen && (
                <div className="absolute left-0 mt-3 w-80 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-50 transform origin-top transition-all animate-fadeIn">
                  {services.map((service) => (
                    <a
                      key={service.id}
                      href={service.href}
                      onClick={() => setIsServicesOpen(false)}
                      className="block px-4 py-3 text-sm text-slate-700 hover:bg-amber-50 hover:text-amber-700 transition-colors border-b border-slate-50 last:border-0"
                    >
                      <div className="font-medium text-slate-900">{service.name}</div>
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a href="#about" className="text-slate-700 hover:text-amber-600 font-medium transition-colors">
              About
            </a>
            <a href="#support" className="text-slate-700 hover:text-amber-600 font-medium transition-colors">
              Support
            </a>
          </div>

          {/* Right Action Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <button className="flex items-center space-x-1.5 text-sm font-medium text-slate-600 hover:text-amber-600 border border-slate-200 hover:border-amber-400 px-3 py-1.5 rounded-lg transition-all">
              <Globe className="w-4 h-4" />
              <span>हिन्दी / En</span>
            </button>
            <button className="flex items-center space-x-1 text-slate-700 hover:text-amber-600 font-medium px-3 py-2 transition-colors">
              <LogIn className="w-4 h-4" />
              <span>Login</span>
            </button>
            <button className="bg-amber-500 hover:bg-amber-600 text-white font-semibold px-5 py-2.5 rounded-xl shadow-md shadow-amber-500/10 hover:shadow-amber-500/20 transform hover:-translate-y-0.5 active:translate-y-0 transition-all">
              Let's Start
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-700 hover:text-amber-600 p-2 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 px-4 pt-2 pb-6 space-y-3">
          <a
            href="#home"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-slate-700 hover:bg-slate-50 font-medium"
          >
            Home
          </a>
          <div className="border-b border-slate-50 pb-2">
            <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Services
            </div>
            {services.map((service) => (
              <a
                key={service.id}
                href={service.href}
                onClick={() => setIsOpen(false)}
                className="block px-6 py-2 text-sm text-slate-700 hover:bg-amber-50 hover:text-amber-700 rounded-lg"
              >
                {service.name}
              </a>
            ))}
          </div>
          <a
            href="#about"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-slate-700 hover:bg-slate-50 font-medium"
          >
            About
          </a>
          <a
            href="#support"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-slate-700 hover:bg-slate-50 font-medium"
          >
            Support
          </a>
          <div className="pt-4 border-t border-slate-100 flex flex-col space-y-3">
            <button className="flex items-center justify-center space-x-2 text-sm font-medium text-slate-600 border border-slate-200 py-2.5 rounded-lg">
              <Globe className="w-4 h-4" />
              <span>हिन्दी / English</span>
            </button>
            <button className="flex items-center justify-center space-x-2 text-slate-700 font-medium py-2.5">
              <LogIn className="w-4 h-4" />
              <span>Login</span>
            </button>
            <button className="w-full bg-amber-500 text-white font-semibold py-3 rounded-xl shadow-md">
              Let's Start
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;