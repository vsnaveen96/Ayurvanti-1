import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Star } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-ayur-cream">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl font-bold text-ayur-brown mb-4">Love from Kitchens</h2>
          <p className="text-stone-600">Don't just take our word for it.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-white p-8 rounded-2xl shadow-md border-t-4 border-ayur-gold">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={16} 
                    className={`${i < t.rating ? 'text-yellow-400 fill-yellow-400' : 'text-stone-300'}`} 
                  />
                ))}
              </div>
              <p className="text-stone-600 mb-6 italic leading-relaxed">"{t.content}"</p>
              <div>
                <h4 className="font-bold text-ayur-dark">{t.name}</h4>
                <p className="text-xs text-stone-500 uppercase tracking-wide">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;