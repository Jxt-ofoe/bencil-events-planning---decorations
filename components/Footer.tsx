
import React from 'react';
import { Facebook, Instagram, Twitter, Phone, MapPin } from 'lucide-react';
import { BUSINESS_DETAILS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-1">
             <a href="#home" className="flex flex-col mb-8">
              <span className="text-2xl font-bold tracking-wider uppercase text-white serif-font">
                Bencil <span className="text-[#C5A059]">Events</span>
              </span>
              <span className="text-[10px] tracking-[0.2em] uppercase text-gray-400 -mt-1 font-medium">
                Planning & Decoration
              </span>
            </a>
            <p className="text-gray-400 leading-relaxed mb-8">
              Specializing in planning and decorating events of all kinds in Accra. We bring creativity and elegance to every detail.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:bg-[#C5A059] hover:text-white hover:border-[#C5A059] transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:bg-[#C5A059] hover:text-white hover:border-[#C5A059] transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:bg-[#C5A059] hover:text-white hover:border-[#C5A059] transition-all">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8 uppercase tracking-widest">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#about" className="text-gray-400 hover:text-[#C5A059] transition-colors">About Us</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-[#C5A059] transition-colors">Our Services</a></li>
              <li><a href="#portfolio" className="text-gray-400 hover:text-[#C5A059] transition-colors">Gallery</a></li>
              <li><a href="#testimonials" className="text-gray-400 hover:text-[#C5A059] transition-colors">Testimonials</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-[#C5A059] transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8 uppercase tracking-widest">Services</h4>
            <ul className="space-y-4">
              <li><a href="#services" className="text-gray-400 hover:text-[#C5A059] transition-colors">Wedding Decoration</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-[#C5A059] transition-colors">Corporate Styling</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-[#C5A059] transition-colors">Birthday Setups</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-[#C5A059] transition-colors">Traditional Weddings</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-[#C5A059] transition-colors">Funeral Decor</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8 uppercase tracking-widest">Contact Info</h4>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <MapPin size={20} className="text-[#C5A059] shrink-0" />
                <span className="text-gray-400">{BUSINESS_DETAILS.address}</span>
              </li>
              <li className="flex gap-4">
                <Phone size={20} className="text-[#C5A059] shrink-0" />
                <a href={`tel:${BUSINESS_DETAILS.phone.replace(/\s/g, '')}`} className="text-gray-400 hover:text-white">{BUSINESS_DETAILS.phone}</a>
              </li>
            </ul>
            <div className="mt-8">
               <h5 className="text-xs font-bold uppercase tracking-[0.2em] text-[#C5A059] mb-2">Areas Served</h5>
               <p className="text-gray-400 text-sm">{BUSINESS_DETAILS.areas}</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Bencil Events Planning and Decorations. All Rights Reserved.
          </p>
          <div className="flex gap-6 text-xs font-bold uppercase tracking-widest text-gray-600">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
