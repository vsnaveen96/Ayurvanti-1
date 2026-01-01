import React from 'react';
import { FEATURES } from '../constants';

const Features: React.FC = () => {
  return (
    <section className="py-20 bg-stone-100">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl font-bold text-ayur-dark mb-4">Why Choose Ayurvanti?</h2>
          <p className="text-stone-600 max-w-2xl mx-auto">We don't just sell spices; we deliver trust. Here is why our customers love us.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map((feature) => (
            <div key={feature.id} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 text-center flex flex-col items-center">
              <div className="bg-stone-50 p-4 rounded-full mb-6">
                {feature.icon}
              </div>
              <h3 className="font-serif text-xl font-bold text-stone-800 mb-3">{feature.title}</h3>
              <p className="text-stone-600 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;