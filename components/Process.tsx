import React from 'react';
import { Search, Droplets, Gauge, PackageCheck } from 'lucide-react';

const Process: React.FC = () => {
  const steps = [
    {
      id: 1,
      title: 'Selection',
      desc: 'Hand-picking the finest raw spices.',
      icon: <Search className="text-white" size={24} />,
    },
    {
      id: 2,
      title: 'Cleaning',
      desc: 'Thorough cleaning & sun-drying.',
      icon: <Droplets className="text-white" size={24} />,
    },
    {
      id: 3,
      title: 'Grinding',
      desc: 'Slow grinding at low temperatures.',
      icon: <Gauge className="text-white" size={24} />,
    },
    {
      id: 4,
      title: 'Packing',
      desc: 'Airtight sealing for maximum freshness.',
      icon: <PackageCheck className="text-white" size={24} />,
    },
  ];

  return (
    <section id="process" className="py-20 bg-ayur-dark text-white relative overflow-hidden">
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-stone-500 to-ayur-dark pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl font-bold mb-4">From Farm to Fork</h2>
          <p className="text-stone-400">Total transparency in how we prepare your spices.</p>
        </div>

        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-stone-700 -translate-y-1/2 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step) => (
              <div key={step.id} className="relative z-10 flex flex-col items-center text-center group">
                <div className="w-16 h-16 rounded-full bg-stone-800 border-2 border-ayur-gold flex items-center justify-center mb-6 group-hover:bg-ayur-gold transition-colors duration-300 shadow-[0_0_15px_rgba(217,119,6,0.3)]">
                  {step.icon}
                </div>
                <h3 className="font-serif text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-stone-400 text-sm max-w-[200px]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;