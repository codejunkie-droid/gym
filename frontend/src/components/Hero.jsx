import React from 'react';
import { ArrowRight, Star } from 'lucide-react';
import { mockData } from '../data/mock';

export default function Hero({ onOpenModal }) {
  const { hero } = mockData;

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={hero.backgroundImage} 
          alt="Gym Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60 md:bg-black/50"></div>
        {/* Gradient Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 text-white mt-10 md:mt-0">
        <div className="max-w-3xl animate-fade-in">
            {/* Rating Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-white/20">
                <div className="flex text-yellow-400">
                    {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <span className="font-semibold text-sm">{hero.rating} Rating ({hero.reviewCount} Reviews)</span>
            </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            TRANSFORM YOUR <br/>
            <span className="text-brand-primary">BODY & LIFE</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl leading-relaxed">
            {hero.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button 
                onClick={onOpenModal}
                className="bg-brand-primary text-brand-dark px-8 py-4 rounded-full font-bold text-lg hover:bg-brand-hover hover:text-white transition-all transform hover:-translate-y-1 hover:shadow-lg flex items-center justify-center gap-2"
            >
              Start Free Trial <ArrowRight size={20} />
            </button>
            <a 
                href="#contact"
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-brand-dark transition-all flex items-center justify-center"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
