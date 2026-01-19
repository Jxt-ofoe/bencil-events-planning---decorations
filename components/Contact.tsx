
import React from 'react';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';
import { BUSINESS_DETAILS } from '../constants';

const Contact: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your inquiry! We will get back to you shortly.');
  };

  return (
    <div className="container mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <span className="text-[#C5A059] font-bold uppercase tracking-[0.3em] text-sm block mb-4">
            Contact Us
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-8">Let’s Decorate Your Dream Event</h2>
          <p className="text-gray-600 text-lg mb-12">
            Ready to start planning? Send us a message or visit our office in Accra. We're excited to hear about your vision!
          </p>

          <div className="space-y-8">
            <div className="flex gap-6 items-start">
              <div className="w-12 h-12 bg-[#FDF2F2] rounded-xl flex items-center justify-center text-[#C5A059] shrink-0">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-lg mb-1">Our Location</h4>
                <p className="text-gray-600 leading-relaxed">{BUSINESS_DETAILS.address}</p>
                <p className="text-gray-400 text-sm mt-1">{BUSINESS_DETAILS.areas}</p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="w-12 h-12 bg-[#FDF2F2] rounded-xl flex items-center justify-center text-[#C5A059] shrink-0">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-lg mb-1">Call Us</h4>
                <a href={`tel:${BUSINESS_DETAILS.phone.replace(/\s/g, '')}`} className="text-gray-600 hover:text-[#C5A059] transition-colors text-xl font-medium">
                  {BUSINESS_DETAILS.phone}
                </a>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="w-12 h-12 bg-[#FDF2F2] rounded-xl flex items-center justify-center text-[#C5A059] shrink-0">
                <Clock size={24} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-lg mb-1">Business Hours</h4>
                <p className="text-gray-600">{BUSINESS_DETAILS.hours}</p>
                <p className="text-red-500 font-medium text-sm">Closed Now</p>
              </div>
            </div>
          </div>

          <div className="mt-12 rounded-2xl overflow-hidden h-64 shadow-inner border border-gray-100">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3971.077651016625!2d-0.19!3d5.60!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNcKwMzYnMDAuMCJOIDDCsDExJzI0LjAiVw!5e0!3m2!1sen!2sgh!4v1620000000000!5m2!1sen!2sgh" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy"
              title="Bencil Events Location"
            ></iframe>
          </div>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-gray-100">
          <h3 className="text-3xl font-bold mb-8 serif-font">Book Your Consultation</h3>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold uppercase tracking-widest text-gray-500 mb-2">Your Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="John Doe"
                  className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#C5A059]/20 focus:border-[#C5A059] transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-bold uppercase tracking-widest text-gray-500 mb-2">Phone Number</label>
                <input 
                  type="tel" 
                  required
                  placeholder="055 253 9800"
                  className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#C5A059]/20 focus:border-[#C5A059] transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold uppercase tracking-widest text-gray-500 mb-2">Event Type</label>
              <select className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#C5A059]/20 focus:border-[#C5A059] transition-all appearance-none cursor-pointer">
                <option>Select an event type</option>
                <option>Wedding</option>
                <option>Birthday Party</option>
                <option>Corporate Event</option>
                <option>Christening / Naming Ceremony</option>
                <option>Funeral</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold uppercase tracking-widest text-gray-500 mb-2">Event Date</label>
              <input 
                type="date" 
                className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#C5A059]/20 focus:border-[#C5A059] transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-bold uppercase tracking-widest text-gray-500 mb-2">Message</label>
              <textarea 
                rows={4}
                placeholder="Tell us about your dream setup..."
                className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#C5A059]/20 focus:border-[#C5A059] transition-all resize-none"
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="w-full bg-gray-900 text-white py-5 rounded-2xl font-bold uppercase tracking-widest hover:bg-[#C5A059] transition-all duration-300 flex items-center justify-center gap-3 shadow-xl"
            >
              Send Request
              <Send size={20} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
