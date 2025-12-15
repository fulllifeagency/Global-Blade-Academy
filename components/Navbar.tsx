import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail } from 'lucide-react';
import Button from './Button';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-brand-dark/95 backdrop-blur-sm py-4 shadow-xl' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          {/* Logo Placeholder */}
          <div className="h-10 w-10 bg-brand-accent rounded-sm flex items-center justify-center font-display font-bold text-xl text-brand-dark">
            GBA
          </div>
          <span className={`font-display font-bold text-xl tracking-tight ${isScrolled ? 'text-white' : 'text-white'}`}>
            GLOBAL BLADE ACADEMY
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#program" className="text-white hover:text-brand-accent transition-colors text-sm font-medium uppercase tracking-wider">The Program</a>
          <a href="#about" className="text-white hover:text-brand-accent transition-colors text-sm font-medium uppercase tracking-wider">About</a>
          <a href="#contact" className="text-white hover:text-brand-accent transition-colors text-sm font-medium uppercase tracking-wider">Contact</a>
          <Button variant="primary" className="py-2 px-6">
            Enroll Now
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-brand-dark border-t border-slate-800 p-6 md:hidden flex flex-col gap-4 shadow-2xl">
          <a href="#program" className="text-white text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>The Program</a>
          <a href="#about" className="text-white text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>About</a>
          <a href="#contact" className="text-white text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>Contact</a>
          <div className="flex flex-col gap-4 mt-4 pt-4 border-t border-slate-800">
             <div className="flex items-center gap-2 text-slate-400">
                <Phone size={16} /> <span>+1 (555) 123-4567</span>
             </div>
             <div className="flex items-center gap-2 text-slate-400">
                <Mail size={16} /> <span>enroll@globalbladeacademy.com</span>
             </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;