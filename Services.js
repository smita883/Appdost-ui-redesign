// src/components/Services.js

import React from 'react';
import { Code, Smartphone, Cloud, PieChart } from 'lucide-react';

const servicesList = [
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    description: 'Building native and cross-platform apps for iOS and Android with a focus on user experience.',
  },
  {
    icon: Code,
    title: 'Web & Software Solutions',
    description: 'Expertise in custom web applications, APIs, and scalable full-stack development.',
  },
  {
    icon: Cloud,
    title: 'Cloud & DevOps',
    description: 'Implementing robust cloud infrastructure and automating deployment for maximum efficiency.',
  },
  {
    icon: PieChart,
    title: 'Data & Analytics',
    description: 'Turning raw data into actionable insights to help your business make informed decisions.',
  },
];

const Services = () => {
  return (
    <section className="py-20 sm:py-28 bg-appdost-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base text-appdost-primary font-semibold tracking-wide uppercase">
            Our Core Expertise
          </h2>
          <p className="mt-2 text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Comprehensive IT Solutions for a Digital World
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {servicesList.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-1 border border-gray-100"
            >
              <div className="p-3 inline-flex rounded-full bg-appdost-primary text-white">
                <service.icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-gray-900">{service.title}</h3>
              <p className="mt-4 text-base text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;