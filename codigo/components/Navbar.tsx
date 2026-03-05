
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../constants';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const textColorClass = isScrolled ? 'text-[#1A1A1A]' : 'text-white';
  const borderColorClass = isScrolled ? 'border-[#1A1A1A]' : 'border-white';
  const buttonHoverClass = isScrolled 
    ? 'hover:bg-[#1A1A1A] hover:text-white' 
    : 'hover:bg-white hover:text-[#1A1A1A]';

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 py-6 px-6 lg:px-12 flex items-center justify-between ${
        isScrolled ? 'bg-[#F9F8F6]/95 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="flex items-center">
        <a href="#" className={`text-2xl font-serif font-bold tracking-widest uppercase transition-colors duration-500 ${textColorClass}`}>
          Nalka
        </a>
      </div>

      {/* Desktop Links */}
      <div className={`hidden md:flex items-center space-x-10 text-xs font-medium uppercase tracking-[0.2em] transition-colors duration-500 ${textColorClass}`}>
        {NAV_LINKS.map((link) => (
          <a 
            key={link.label} 
            href={link.href} 
            className="hover:opacity-60 transition-all duration-300"
          >
            {link.label}
          </a>
        ))}
        <a 
          href="#contacto" 
          className={`px-6 py-2 border transition-all duration-300 ${borderColorClass} ${buttonHoverClass}`}
        >
          Conversemos
        </a>
      </div>

      {/* Mobile Toggle */}
      <button 
        className={`md:hidden transition-colors duration-500 ${textColorClass}`} 
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-[#F9F8F6] shadow-xl p-8 flex flex-col space-y-6 md:hidden border-t border-neutral-100 animate-in fade-in slide-in-from-top-4">
          {NAV_LINKS.map((link) => (
            <a 
              key={link.label} 
              href={link.href} 
              className="text-lg font-serif text-[#1A1A1A] hover:pl-2 transition-all" 
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a 
            href="#contacto" 
            className="w-full text-center py-4 bg-[#1A1A1A] text-white font-medium uppercase text-xs tracking-widest"
            onClick={() => setMobileMenuOpen(false)}
          >
            Conversemos
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
