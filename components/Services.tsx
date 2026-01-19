
import React from 'react';
import * as Icons from 'lucide-react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <div className="container mx-auto px-6">
      <div className="text-center max-w-2xl mx-auto mb-20">
        <span className="text-[#C5A059] font-bold uppercase tracking-[0.3em] text-sm block mb-4">
          What We Offer
        </span>
        <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Premium Services</h2>
        <p className="text-gray-600 text-lg">
          We offer a comprehensive range of event planning and decoration services, tailored to meet the needs of every client in Accra.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES.map((service) => {
          const IconComponent = (Icons as any)[service.icon] || Icons.Sparkles;
          return (
            <div 
              key={service.id} 
              className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 group border border-gray-100 hover:border-[#F4C2C2]/50"
            >
              <div className="w-16 h-16 bg-[#FDF2F2] rounded-2xl flex items-center justify-center text-[#E89393] mb-8 group-hover:bg-[#C5A059] group-hover:text-white transition-colors duration-300">
                <IconComponent size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4 group-hover:text-[#C5A059] transition-colors">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Services;
