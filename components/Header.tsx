
import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Instagram, Facebook } from 'lucide-react';
import { BUSINESS_DETAILS } from '../constants';

interface HeaderProps {
  activeSection: string;
}

const Header: React.FC<HeaderProps> = ({ activeSection }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Services', href: '#services', id: 'services' },
    { name: 'Portfolio', href: '#portfolio', id: 'portfolio' },
    { name: 'Testimonials', href: '#testimonials', id: 'testimonials' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <a href="#home" className="flex flex-col shrink-0 relative z-50">
          <span className={`text-xl md:text-2xl font-bold tracking-wider uppercase serif-font transition-colors duration-300 ${isMenuOpen ? 'text-gray-900' : isScrolled ? 'text-gray-900' : 'text-white'}`}>
            Bencil <span className="text-[#C5A059]">Events</span>
          </span>
          <span className={`text-[10px] tracking-[0.2em] uppercase -mt-1 font-medium transition-colors duration-300 ${isMenuOpen ? 'text-gray-500' : isScrolled ? 'text-gray-500' : 'text-gray-300'}`}>
            Planning & Decoration
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center md:space-x-4 lg:space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`text-[10px] lg:text-xs font-bold tracking-widest uppercase transition-colors hover:text-[#C5A059] ${
                activeSection === link.id 
                  ? 'text-[#C5A059]' 
                  : isScrolled ? 'text-gray-600' : 'text-white/90'
              }`}
            >
              {link.name}
            </a>
          ))}
          <a 
            href={`tel:${BUSINESS_DETAILS.phone.replace(/\s/g, '')}`}
            className="flex items-center gap-2 bg-[#C5A059] text-white px-4 lg:px-6 py-2 rounded-full text-[10px] lg:text-xs font-bold tracking-widest uppercase hover:bg-[#B48F4A] transition-all transform hover:scale-105 shadow-md shrink-0"
          >
            <Phone size={14} />
            <span className="hidden lg:inline">{BUSINESS_DETAILS.phone}</span>
            <span className="lg:hidden uppercase">Call</span>
          </a>
        </nav>

        {/* Mobile Nav Toggle */}
        <button 
          className={`md:hidden p-2 relative z-50 transition-transform active:scale-90 ${isMenuOpen || isScrolled ? 'text-gray-900' : 'text-white'}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-500 md:hidden ${
          isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={handleNavClick}
      />

      {/* Mobile Menu Slide-out Panel */}
      <div 
        className={`fixed top-0 right-0 bottom-0 w-full max-w-[320px] bg-white z-40 shadow-2xl transition-transform duration-500 ease-in-out md:hidden flex flex-col ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex-1 flex flex-col pt-24 px-8 overflow-y-auto overflow-x-hidden">
          <div className={`serif-font text-xs font-bold uppercase tracking-[0.3em] text-[#C5A059] mb-8 border-b border-gray-100 pb-4 transition-all duration-700 delay-100 ${isMenuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            Navigation
          </div>
          
          <nav className="flex flex-col space-y-6">
            {navLinks.map((link, index) => (
              <a
                key={link.id}
                href={link.href}
                onClick={handleNavClick}
                style={{ transitionDelay: `${(index + 2) * 100}ms` }}
                className={`text-xl font-bold uppercase tracking-widest transition-all duration-500 hover:text-[#C5A059] hover:translate-x-2 ${
                  isMenuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                } ${
                  activeSection === link.id ? 'text-[#C5A059]' : 'text-gray-900'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="mt-12 space-y-8">
            <div className={`serif-font text-xs font-bold uppercase tracking-[0.3em] text-[#C5A059] mb-4 border-b border-gray-100 pb-4 transition-all duration-700 delay-[800ms] ${isMenuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
              Get in Touch
            </div>
            
            <a 
              href={`tel:${BUSINESS_DETAILS.phone.replace(/\s/g, '')}`}
              className={`flex items-center gap-4 bg-[#C5A059] text-white px-6 py-4 rounded-xl text-sm font-bold tracking-widest uppercase shadow-lg hover:bg-[#B48F4A] transition-all duration-700 delay-[900ms] ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <Phone size={18} />
              Call {BUSINESS_DETAILS.phone}
            </a>

            <div className={`flex gap-4 transition-all duration-700 delay-[1000ms] ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <a href="#" className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-[#F4C2C2] hover:text-white transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-[#F4C2C2] hover:text-white transition-all">
                <Facebook size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className={`p-8 bg-gray-50 border-t border-gray-100 transition-all duration-700 delay-[1100ms] ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">
            Bencil Events &copy; {new Date().getFullYear()}
          </p>
          <p className="text-[9px] text-gray-400 mt-1 uppercase tracking-tighter">
            {BUSINESS_DETAILS.address}
          </p>
        </div>
      </div>
    </header>
  );
};

export default Header;
