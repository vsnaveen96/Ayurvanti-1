import React from 'react';
import { Product, Testimonial, Feature } from './types';
import { ShieldCheck, Leaf, Sparkles, HeartHandshake } from 'lucide-react';

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Turmeric Powder',
    hindiName: 'Haldi',
    price: 240,
    weight: '500g',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?q=80&w=800&auto=format&fit=crop',
    color: 'bg-yellow-500',
  },
  {
    id: 'p2',
    name: 'Red Chili Powder',
    hindiName: 'Lal Mirch',
    price: 320,
    weight: '500g',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=800&auto=format&fit=crop',
    color: 'bg-red-600',
  },
  {
    id: 'p3',
    name: 'Coriander Powder',
    hindiName: 'Dhaniya',
    price: 180,
    weight: '500g',
    image: 'https://images.unsplash.com/photo-1596040033282-f198906de5b8?q=80&w=800&auto=format&fit=crop',
    color: 'bg-emerald-600',
  },
  {
    id: 'p4',
    name: 'Garam Masala',
    hindiName: 'Royal Blend',
    price: 450,
    weight: '250g',
    image: 'https://images.unsplash.com/photo-1542365858-3b6a2271a4f8?q=80&w=800&auto=format&fit=crop',
    color: 'bg-amber-800',
  },
];

export const FEATURES: Feature[] = [
  {
    id: 'f1',
    title: '100% Pure',
    description: 'No fillers, no artificial colors, just nature’s goodness.',
    icon: <ShieldCheck className="w-8 h-8 text-ayur-gold" />,
  },
  {
    id: 'f2',
    title: 'Freshly Ground',
    description: 'Ground in small batches to retain essential oils and aroma.',
    icon: <Leaf className="w-8 h-8 text-ayur-green" />,
  },
  {
    id: 'f3',
    title: 'Hygienic Packaging',
    description: 'Sealed instantly to lock in freshness and ensure safety.',
    icon: <Sparkles className="w-8 h-8 text-ayur-red" />,
  },
  {
    id: 'f4',
    title: 'Trusted by Families',
    description: 'The secret ingredient in thousands of home-cooked meals.',
    icon: <HeartHandshake className="w-8 h-8 text-ayur-brown" />,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Anjali S.',
    role: 'Home Chef',
    content: "The aroma of Ayurvanti's Turmeric takes me back to my grandmother's kitchen. It's so potent, I need to use only half of what I usually do.",
    rating: 5,
  },
  {
    id: 't2',
    name: 'Rahul M.',
    role: 'Verified Buyer',
    content: "Finally, a brand that doesn't mix saw dust in coriander powder. You can feel the texture and taste the difference immediately.",
    rating: 5,
  },
  {
    id: 't3',
    name: 'Mrs. Deshmukh',
    role: 'Mother of two',
    content: "I'm very particular about what I feed my kids. Ayurvanti's purity promise is why I switched completely to their spices.",
    rating: 4,
  },
];

export const WHATSAPP_NUMBER = "919876543210"; // Placeholder number
