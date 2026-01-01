import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center gap-12">
          
          <div className="w-full md:w-1/2">
             <div className="grid grid-cols-2 gap-4">
               <img src="https://images.unsplash.com/photo-1509358271058-acd22cc93898?q=80&w=800&auto=format&fit=crop" alt="Spice Market" className="rounded-lg shadow-lg w-full h-64 object-cover transform translate-y-8" />
               <img src="https://images.unsplash.com/photo-1564419320461-6870880221ad?q=80&w=800&auto=format&fit=crop" alt="Grinding Spices" className="rounded-lg shadow-lg w-full h-64 object-cover" />
             </div>
          </div>

          <div className="w-full md:w-1/2">
            <h4 className="text-ayur-gold font-bold uppercase tracking-widest text-sm mb-2">Our Story</h4>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-ayur-brown mb-6">Keeping the Tradition of Purity Alive</h2>
            <div className="w-20 h-1 bg-ayur-red mb-6"></div>
            <p className="text-stone-600 leading-relaxed text-lg mb-6">
              At Ayurvanti, we believe that food is medicine, and spices are its soul. In a market flooded with adulterated products, we stand for absolute honesty. 
            </p>
            <p className="text-stone-600 leading-relaxed text-lg mb-8">
              We source our raw spices directly from farmers who follow traditional farming practices. Every batch is cleaned, sun-dried, and slow-ground to preserve its natural oils, vivid color, and therapeutic properties. No preservatives, no fillers—just 100% pure goodness.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h3 className="font-serif text-3xl font-bold text-ayur-gold">500+</h3>
                <p className="text-stone-500">Happy Families</p>
              </div>
              <div>
                <h3 className="font-serif text-3xl font-bold text-ayur-gold">100%</h3>
                <p className="text-stone-500">Purity Guaranteed</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;