import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from './ui/button';

export default function Navbar({ onOpenModal }) {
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
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <a href="#" className={`text-2xl font-bold tracking-tighter ${isScrolled ? 'text-brand-dark' : 'text-white'}`}>
          ZURICH<span className="text-brand-primary">FITNESS</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {['About', 'Programs', 'Trainers', 'Reviews'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className={`font-medium hover:text-brand-primary transition-colors ${
                isScrolled ? 'text-brand-dark' : 'text-white'
              }`}
            >
              {item}
            </a>
          ))}
          <button 
            onClick={onOpenModal}
            className="bg-brand-primary text-brand-dark px-6 py-2.5 rounded-full font-semibold hover:bg-brand-hover hover:text-white transition-all transform hover:-translate-y-0.5"
          >
            Join Now
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-brand-dark"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} className={isScrolled ? 'text-black' : 'text-white'} /> : <Menu size={24} className={isScrolled ? 'text-black' : 'text-white'} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg py-6 px-4 flex flex-col gap-4">
          {['About', 'Programs', 'Trainers', 'Reviews'].map((item) => (
            <a 
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-brand-dark font-medium text-lg"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item}
            </a>
          ))}
          <button 
            onClick={() => {
                onOpenModal();
                setIsMobileMenuOpen(false);
            }}
            className="bg-brand-primary text-brand-dark w-full py-3 rounded-full font-bold"
          >
            Join Now
          </button>
        </div>
      )}
    </nav>
  );
}
