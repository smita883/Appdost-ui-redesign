// src/components/Footer.js

import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 border-t border-gray-700">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Column 1: Logo & Mission */}
          <div className="col-span-2 md:col-span-2">
            <h3 className="text-2xl font-extrabold text-white tracking-wider">
                AppDost<span className="text-appdost-primary font-normal ml-1">IT</span>
            </h3>
            <p className="mt-4 text-sm text-gray-400">
              Complete IT Solution: Innovating for a better digital future.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider">Quick Links</h4>
            <ul className="mt-4 space-y-4">
              {['Home', 'Services', 'Portfolio', 'Careers'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-400 hover:text-white">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider">Services</h4>
            <ul className="mt-4 space-y-4">
              {['Web Dev', 'Mobile Apps', 'Cloud Solutions', 'UI/UX Design'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-400 hover:text-white">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider">Contact</h4>
            <p className="mt-4 text-sm text-gray-400">
              Email: hr@appdost.in
              <br />
              Location: India
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-700 pt-8">
          <p className="text-base text-center text-gray-500">
            &copy; {new Date().getFullYear()} AppDost. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;