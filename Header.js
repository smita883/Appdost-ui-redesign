// src/components/Header.js

import React from 'react';
import { Menu, X } from 'lucide-react'; // You'll need to install lucide-react for icons

// Note: To use 'lucide-react', run: npm install lucide-react

const Header = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const navItems = [
    { name: 'Home', href: '#' },
    { name: 'Services', href: '#' },
    { name: 'Portfolio', href: '#' },
    { name: 'About Us', href: '#' },
    { name: 'Contact', href: '#' },
  ];

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Branding */}
          <a href="#" className="flex-shrink-0 text-xl font-extrabold text-appdost-primary tracking-wider">
            AppDost<span className="text-gray-900 font-normal ml-1">IT</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-appdost-secondary hover:text-appdost-primary transition duration-150"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Contact Button */}
          <button className="hidden md:inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-appdost-primary hover:bg-indigo-700 transition duration-150">
            Get a Quote
          </button>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-appdost-secondary hover:text-appdost-primary focus:outline-none focus:ring-2 focus:ring-inset focus:ring-appdost-primary"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block px-3 py-2 rounded-md text-base font-medium text-appdost-secondary hover:bg-appdost-bg hover:text-appdost-primary"
              >
                {item.name}
              </a>
            ))}
            <button className="w-full mt-2 items-center px-3 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-appdost-primary hover:bg-indigo-700 transition duration-150">
                Get a Quote
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;