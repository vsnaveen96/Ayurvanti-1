import React from 'react';
import { Facebook, Instagram, Twitter, MapPin, Mail, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-ayur-dark text-stone-400 py-16">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div>
            <a href="#" className="font-serif text-3xl font-bold text-white mb-6 block">
              Ayur<span className="text-ayur-gold">vanti</span>
            </a>
            <p className="text-sm leading-relaxed mb-6">
              Bringing the authentic taste of India to your kitchen with 100% pure, unadulterated spices.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-ayur-gold transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-ayur-gold transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-ayur-gold transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#hero" className="hover:text-ayur-gold transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-ayur-gold transition-colors">About Us</a></li>
              <li><a href="#products" className="hover:text-ayur-gold transition-colors">Products</a></li>
              <li><a href="#testimonials" className="hover:text-ayur-gold transition-colors">Testimonials</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-ayur-gold shrink-0 mt-1" />
                <span>123 Spice Market Road,<br/>Khari Baoli, Delhi - 110006</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-ayur-gold shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-ayur-gold shrink-0" />
                <span>hello@ayurvanti.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter (Visual only) */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Stay Updated</h4>
            <p className="text-sm mb-4">Subscribe for offers and recipes.</p>
            <form className="flex flex-col gap-2" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-stone-800 border border-stone-700 rounded px-4 py-2 focus:outline-none focus:border-ayur-gold"
              />
              <button className="bg-ayur-gold text-white font-bold py-2 rounded hover:bg-amber-500 transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-stone-800 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Ayurvanti Spices. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;