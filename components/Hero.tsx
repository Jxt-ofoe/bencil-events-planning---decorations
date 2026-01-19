
import React from 'react';
import { Star, ArrowRight, Phone } from 'lucide-react';
import { BUSINESS_DETAILS } from '../constants';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen min-h-[600px] flex items-center overflow-hidden">
      {/* Background with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('https://picsum.photos/1920/1080?random=100')` }}
      >
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-6 bg-white/10 backdrop-blur-md w-fit px-4 py-1.5 rounded-full border border-white/20">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className="fill-[#C5A059] text-[#C5A059]" />
              ))}
            </div>
            <span className="text-white text-xs font-bold uppercase tracking-widest">
              5.0 Rating (6 Reviews)
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl text-white font-bold leading-[1.1] mb-6">
            Beautifully <span className="text-[#F4C2C2] italic">Planned.</span> <br /> 
            Elegantly <span className="text-[#C5A059]">Decorated.</span>
          </h1>

          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl leading-relaxed">
            From intimate gatherings to grand celebrations, we bring creativity, elegance, and attention to detail to every event in Accra and beyond.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#contact" 
              className="bg-[#C5A059] hover:bg-[#B48F4A] text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all transform hover:-translate-y-1 shadow-xl"
            >
              Book Your Event
              <ArrowRight size={20} />
            </a>
            <a 
              href={`tel:${BUSINESS_DETAILS.phone.replace(/\s/g, '')}`} 
              className="bg-white hover:bg-gray-100 text-gray-900 px-10 py-5 rounded-full font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all transform hover:-translate-y-1 shadow-lg"
            >
              <Phone size={20} />
              Call Now
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center p-1">
          <div className="w-1 h-2 bg-white rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
