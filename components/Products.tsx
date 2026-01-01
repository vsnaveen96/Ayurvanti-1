import React from 'react';
import { PRODUCTS } from '../constants';
import { ShoppingCart } from 'lucide-react';

const Products: React.FC = () => {
  const handleScrollToOrder = (productName: string) => {
    const orderSection = document.getElementById('order');
    if (orderSection) {
      orderSection.scrollIntoView({ behavior: 'smooth' });
      // In a real app, this would pre-fill the form state
      // For now, we simulate by dispatching a custom event or just focusing
      setTimeout(() => {
        const input = document.getElementById('product-select') as HTMLSelectElement;
        if(input) input.value = productName;
      }, 500);
    }
  };

  return (
    <section id="products" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <span className="text-ayur-red font-bold uppercase tracking-widest text-sm">Our Selection</span>
          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-ayur-brown mt-2">Authentic Spices</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="group relative bg-white rounded-2xl shadow-lg border border-stone-100 overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col">
              
              {/* Image Area */}
              <div className="aspect-[4/3] overflow-hidden bg-stone-200 relative">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors"></div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-stone-800">
                  {product.weight}
                </div>
              </div>

              {/* Content Area */}
              <div className="p-6 flex flex-col flex-grow">
                <div className="mb-4">
                  <h3 className="font-serif text-2xl font-bold text-stone-800 group-hover:text-ayur-gold transition-colors">{product.name}</h3>
                  <p className="text-sm text-stone-500 italic font-medium">{product.hindiName}</p>
                </div>
                
                <div className="mt-auto flex items-center justify-between">
                  <span className="text-2xl font-bold text-ayur-dark">₹{product.price}</span>
                  <button 
                    onClick={() => handleScrollToOrder(product.name)}
                    className="bg-ayur-brown text-white p-3 rounded-full hover:bg-ayur-gold transition-colors shadow-md"
                    aria-label={`Buy ${product.name}`}
                  >
                    <ShoppingCart size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;