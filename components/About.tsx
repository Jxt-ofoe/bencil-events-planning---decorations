
import React from 'react';
import { BUSINESS_DETAILS } from '../constants';

const About: React.FC = () => {
  return (
    <div className="container mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <div className="aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl">
            <img 
              src="https://picsum.photos/800/1000?random=1" 
              alt="Event Decor Detail" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-10 -right-10 hidden md:block w-72 aspect-square overflow-hidden rounded-2xl border-8 border-white shadow-xl">
             <img 
              src="https://picsum.photos/400/400?random=2" 
              alt="Bencil Events Setup" 
              className="w-full h-full object-cover"
            />
          </div>
          {/* Accent Gold Circle */}
          <div className="absolute -z-10 top-20 -left-10 w-64 h-64 bg-[#F4C2C2]/30 rounded-full blur-3xl"></div>
        </div>

        <div>
          <span className="text-[#C5A059] font-bold uppercase tracking-[0.3em] text-sm block mb-4">
            Welcome to Bencil Events
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
            Crafting Unforgettable <br />
            Moments with Passion
          </h2>
          
          <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
            <p>
              At <strong className="text-gray-900">Bencil Events Planning and Decorations</strong>, every event is treated as a unique masterpiece. We believe that your special day deserves nothing less than perfection.
            </p>
            <p>
              Based in the heart of Accra, we specialize in combining creative décor with professional planning to deliver events that are elegant, memorable, and stress-free. From the first consultation to the final cleanup, we are dedicated to bringing your vision to life.
            </p>
            <p>
              Our signature style blends <span className="text-[#C5A059] font-semibold italic">timeless elegance</span> with modern creativity, ensuring that every detail—from floral arrangements to lighting—harmonizes perfectly to create an atmosphere of pure celebration.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 mt-12 border-t border-gray-100 pt-10">
            <div>
              <span className="text-3xl font-bold text-gray-900 block mb-1 serif-font">100+</span>
              <span className="text-sm text-gray-500 uppercase tracking-widest font-medium">Events Planned</span>
            </div>
            <div>
              <span className="text-3xl font-bold text-[#C5A059] block mb-1 serif-font">5.0</span>
              <span className="text-sm text-gray-500 uppercase tracking-widest font-medium">Google Rating</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
