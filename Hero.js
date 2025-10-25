// src/components/Hero.js

import React from 'react';

const Hero = () => {
  return (
    <section className="relative overflow-hidden pt-16 pb-24 sm:pt-24 sm:pb-32 lg:pt-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12">
          {/* Content Column */}
          <div className="col-span-6 flex flex-col justify-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 leading-tight">
              Future-Proof Your Business with <span className="text-appdost-primary block">Complete IT Solutions.</span>
            </h1>
            <p className="mt-6 text-xl text-gray-600 max-w-lg">
              From seamless mobile apps to robust enterprise systems, AppDost delivers innovative technology to drive your success.
            </p>
            <div className="mt-10 flex space-x-4">
              <button className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg shadow-xl text-white bg-appdost-primary hover:bg-indigo-700 transition duration-300 transform hover:scale-105">
                Start Your Project
              </button>
              <button className="inline-flex items-center justify-center px-6 py-3 border-2 border-appdost-primary text-base font-medium rounded-lg text-appdost-primary bg-white hover:bg-indigo-50 transition duration-300">
                View Services
              </button>
            </div>
          </div>

          {/* Image/Illustration Column */}
          <div className="col-span-6 mt-12 lg:mt-0 relative">
            {/* Replace this with a suitable image or illustration */}
            <div className="relative aspect-w-16 aspect-h-9 lg:aspect-none lg:h-96 w-full rounded-xl shadow-2xl overflow-hidden bg-gray-100 flex items-center justify-center">
              <span className="text-2xl text-gray-500 p-8 text-center">
                [Placeholder for a High-Quality Technology/Coding Illustration]
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;