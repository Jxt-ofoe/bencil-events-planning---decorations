
import React from 'react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS, BUSINESS_DETAILS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <div className="container mx-auto px-6">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="flex items-center justify-center gap-1 mb-6">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={24} className="fill-[#C5A059] text-[#C5A059]" />
          ))}
        </div>
        <h2 className="text-4xl md:text-5xl font-bold mb-6 italic serif-font">"Perfect 5.0 Rating from Our Clients"</h2>
        <p className="text-gray-600 text-lg">
          Our commitment to excellence has earned us the trust and praise of clients across Accra. Here's what some of them have to say about Bencil Events.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {TESTIMONIALS.map((testimonial) => (
          <div key={testimonial.id} className="bg-white p-12 rounded-[2rem] shadow-sm relative border border-gray-100">
            <Quote size={40} className="text-[#F4C2C2]/50 absolute top-10 right-10" />
            
            <div className="flex gap-1 mb-6">
              {[...Array(testimonial.rating)].map((_, i) => (
                <Star key={i} size={16} className="fill-[#C5A059] text-[#C5A059]" />
              ))}
            </div>
            
            <p className="text-gray-700 text-lg leading-relaxed mb-8 italic">
              "{testimonial.content}"
            </p>
            
            <div>
              <h4 className="font-bold text-gray-900 text-xl serif-font">{testimonial.name}</h4>
              <p className="text-[#C5A059] text-sm font-bold uppercase tracking-widest">{testimonial.role}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-20 text-center">
        <p className="text-gray-500 uppercase tracking-widest font-bold text-sm mb-4">
          Trust the experts in event decoration
        </p>
        <div className="inline-flex items-center gap-4 bg-white px-8 py-4 rounded-full shadow-md border border-gray-100">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_Logo.svg" 
            alt="Google" 
            className="h-6"
          />
          <div className="h-6 w-[1px] bg-gray-200"></div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-gray-900">5.0</span>
            <div className="flex">
               {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className="fill-[#C5A059] text-[#C5A059]" />
              ))}
            </div>
            <span className="text-gray-500 text-xs">({BUSINESS_DETAILS.reviewsCount} Reviews)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
