import React from 'react';

export interface Product {
  id: string;
  name: string;
  hindiName: string;
  price: number;
  weight: string;
  image: string;
  color: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}