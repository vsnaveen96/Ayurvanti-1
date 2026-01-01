import React, { useState } from 'react';
import { PRODUCTS, WHATSAPP_NUMBER } from '../constants';
import { Send, Phone, MessageSquare } from 'lucide-react';

const ContactOrder: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    product: PRODUCTS[0].name,
    quantity: '1',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hello Ayurvanti, I would like to place an order.%0A%0A*Name:* ${formData.name}%0A*Mobile:* ${formData.mobile}%0A*Product:* ${formData.product}%0A*Quantity:* ${formData.quantity}%0A%0APlease confirm availability.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  return (
    <section id="order" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="bg-ayur-brown rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          
          {/* Left: Info */}
          <div className="lg:w-2/5 p-10 lg:p-16 text-white bg-stone-800 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-ayur-gold rounded-full opacity-10 -translate-y-1/2 translate-x-1/2"></div>
            
            <h3 className="font-serif text-3xl font-bold mb-6">Ready to Taste the Difference?</h3>
            <p className="text-stone-300 mb-8 leading-relaxed">
              Ordering is simple. Fill out the form, or message us directly on WhatsApp. We ship pan-India with secure packaging.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-stone-700 flex items-center justify-center text-ayur-gold">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-sm text-stone-400">Call Us</p>
                  <p className="font-bold text-lg">+91 98765 43210</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-green-900/50 flex items-center justify-center text-green-400">
                  <MessageSquare size={20} />
                </div>
                <div>
                  <p className="text-sm text-stone-400">WhatsApp</p>
                  <p className="font-bold text-lg">+91 98765 43210</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:w-3/5 p-10 lg:p-16 bg-white">
            <h3 className="text-2xl font-bold text-ayur-brown mb-6">Quick Order Form</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">Your Name</label>
                  <input 
                    type="text" 
                    name="name" 
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-stone-50 border border-stone-200 focus:border-ayur-gold focus:ring-1 focus:ring-ayur-gold outline-none transition-all"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">Mobile Number</label>
                  <input 
                    type="tel" 
                    name="mobile" 
                    required
                    value={formData.mobile}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-stone-50 border border-stone-200 focus:border-ayur-gold focus:ring-1 focus:ring-ayur-gold outline-none transition-all"
                    placeholder="10-digit number"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">Select Product</label>
                  <select 
                    id="product-select"
                    name="product"
                    value={formData.product}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-stone-50 border border-stone-200 focus:border-ayur-gold focus:ring-1 focus:ring-ayur-gold outline-none transition-all"
                  >
                    {PRODUCTS.map(p => (
                      <option key={p.id} value={p.name}>{p.name} ({p.weight}) - ₹{p.price}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">Quantity</label>
                  <input 
                    type="number" 
                    name="quantity" 
                    min="1"
                    max="50"
                    value={formData.quantity}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-stone-50 border border-stone-200 focus:border-ayur-gold focus:ring-1 focus:ring-ayur-gold outline-none transition-all"
                  />
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full bg-ayur-gold hover:bg-amber-500 text-white font-bold py-4 rounded-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
              >
                Place Order on WhatsApp <Send size={20} />
              </button>
              <p className="text-center text-xs text-stone-400 mt-4">
                *Clicking submits opens WhatsApp with your pre-filled order details.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactOrder;