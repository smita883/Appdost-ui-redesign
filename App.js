// src/App.js

import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-appdost-bg antialiased">
      <Header />
      <main>
        <Hero />
        <Services />
        {/* You can add more sections here: AboutUs, Contact, Testimonials, etc. */}
      </main>
      <Footer />
    </div>
  );
}

export default App;