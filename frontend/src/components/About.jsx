import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { mockData } from '../data/mock';

export default function About() {
  const { about } = mockData;

  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image Side */}
          <div className="lg:w-1/2 relative">
            <div className="relative rounded-[32px] overflow-hidden shadow-2xl">
                <img 
                src={about.image} 
                alt="About Zurich Fitness" 
                className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700"
                />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 bg-brand-primary p-8 rounded-[32px] shadow-lg hidden md:block">
                <p className="text-brand-dark font-bold text-2xl leading-tight">
                    Women <br/> Owned <br/> Business
                </p>
            </div>
          </div>

          {/* Content Side */}
          <div className="lg:w-1/2">
            <span className="text-brand-hover font-bold tracking-wider uppercase text-sm mb-2 block">
                Who We Are
            </span>
            <h2 className="heading-2 mb-6">
              {about.title}
            </h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              {about.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {about.features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="text-brand-secondary shrink-0" size={24} />
                  <span className="text-brand-dark font-medium">{feature}</span>
                </div>
              ))}
            </div>

            <div className="mt-10">
                <a href="#programs" className="btn-secondary">
                    Explore Programs
                </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
