
import React from 'react';
import { Heart, Sparkles, Music, Users, Baby, CalendarDays, Ghost } from 'lucide-react';
import { Service, PortfolioItem, Testimonial } from './types';

export const BUSINESS_DETAILS = {
  name: "Bencil Events Planning and Decorations",
  phone: "055 253 9800",
  address: "46 Nii Odai Ayiku Rd, Accra, Ghana",
  areas: "Accra and nearby areas",
  hours: "Opens 8:00 AM",
  rating: 5.0,
  reviewsCount: 6,
  whatsapp: "233552539800",
  email: "info@bencilevents.com"
};

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Event Planning & Coordination',
    description: 'Flawless execution from concept to final cleanup. We handle every detail so you can enjoy your day.',
    icon: 'Sparkles'
  },
  {
    id: '2',
    title: 'Event Decorations & Styling',
    description: 'Transforming venues into magical spaces with our signature blush and gold aesthetic.',
    icon: 'Heart'
  },
  {
    id: '3',
    title: 'Weddings',
    description: 'Both Traditional and White wedding setups tailored to tell your unique love story.',
    icon: 'Heart'
  },
  {
    id: '4',
    title: 'Corporate Events',
    description: 'Professional, elegant, and on-brand. We create environments that impress clients and staff.',
    icon: 'Users'
  },
  {
    id: '5',
    title: 'Birthday Parties',
    description: 'Celebrate your milestones in style with themed decor and seamless planning.',
    icon: 'Music'
  },
  {
    id: '6',
    title: 'Baby Naming & Christening',
    description: 'Soft, beautiful setups to welcome the newest members of your family.',
    icon: 'Baby'
  },
  {
    id: '7',
    title: 'Funeral Decorations',
    description: 'Dignified and respectful decor to honor and celebrate the lives of loved ones.',
    icon: 'Ghost'
  }
];

export const PORTFOLIO: PortfolioItem[] = [
  { id: '1', title: 'Grand Royal Wedding', category: 'Weddings', imageUrl: 'https://picsum.photos/800/600?random=11' },
  { id: '2', title: 'Corporate Gala Dinner', category: 'Corporate', imageUrl: 'https://picsum.photos/800/600?random=12' },
  { id: '3', title: 'Summer Garden Party', category: 'Birthdays', imageUrl: 'https://picsum.photos/800/600?random=13' },
  { id: '4', title: 'Elegant Traditional Wedding', category: 'Weddings', imageUrl: 'https://picsum.photos/800/600?random=14' },
  { id: '5', title: 'Gold Theme Anniversary', category: 'Special', imageUrl: 'https://picsum.photos/800/600?random=15' },
  { id: '6', title: 'Luxury Baby Shower', category: 'Christening', imageUrl: 'https://picsum.photos/800/600?random=16' },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Abena Mensah',
    role: 'Bride',
    content: 'Bencil Events made my wedding look like a fairy tale. The gold and blush details were absolutely stunning!',
    rating: 5
  },
  {
    id: '2',
    name: 'Kofi Owusu',
    role: 'Corporate Manager',
    content: 'Very professional team. They handled our product launch decor with such precision. Highly recommended.',
    rating: 5
  },
  {
    id: '3',
    name: 'Ama Serwaa',
    role: 'Birthday Celebrant',
    content: 'The most creative decorators in Accra. My 30th birthday setup was the talk of the town!',
    rating: 5
  }
];
