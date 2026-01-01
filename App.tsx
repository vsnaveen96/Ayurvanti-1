import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import Products from './components/Products';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import ContactOrder from './components/ContactOrder';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="font-sans text-stone-800">
      <Header />
      <main>
        <Hero />
        <Features />
        <About />
        <Products />
        <Process />
        <Testimonials />
        <ContactOrder />
      </main>
      <Footer />
    </div>
  );
};

export default App;