import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-ayur-cream">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-orange-100 rounded-l-[100px] opacity-60 z-0 translate-x-1/4"></div>
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-block px-4 py-1 bg-white border border-ayur-gold/30 rounded-full text-ayur-brown text-sm font-bold tracking-wider mb-6">
              ESTD. 2024 • PREMIUM QUALITY
            </div>
            <h1 className="font-serif text-5xl lg:text-7xl font-bold text-ayur-dark leading-tight mb-6">
              Pure Spices. <br />
              <span className="text-ayur-gold italic">Authentic Taste.</span>
            </h1>
            <p className="text-lg text-stone-600 mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0">
              Rediscover the soul of Indian cooking with our 100% natural, stone-ground spices. Handpicked from the best farms, delivered to your kitchen.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a 
                href="#products"
                className="bg-ayur-brown text-white px-8 py-4 rounded-full font-bold hover:bg-stone-800 transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Order Now <ArrowRight size={20} />
              </a>
              <a 
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi Ayurvanti, I would like to explore your spices.`}
                target="_blank"
                rel="noreferrer"
                className="bg-white border-2 border-green-600 text-green-700 px-8 py-4 rounded-full font-bold hover:bg-green-50 transition-all flex items-center justify-center gap-2"
              >
                <MessageCircle size={20} /> Order via WhatsApp
              </a>
            </div>
          </div>

          {/* Hero Image */}
          <div className="flex-1 w-full max-w-lg lg:max-w-none relative">
            <div className="relative aspect-square rounded-full border-8 border-white shadow-2xl overflow-hidden animate-fade-in">
              <img 
                src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=1000&auto=format&fit=crop" 
                alt="Vibrant Spices" 
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
              />
            </div>
            {/* Floating Badge */}
            <div className="absolute bottom-10 left-0 bg-white p-4 rounded-xl shadow-lg border-l-4 border-ayur-gold hidden md:block animate-bounce-slow">
              <p className="text-ayur-brown font-bold text-lg">100% Natural</p>
              <p className="text-stone-500 text-sm">No Preservatives</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;