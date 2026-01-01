import React from 'react';
import { ArrowRight } from 'lucide-react';
import { mockData } from '../data/mock';

export default function Programs({ onOpenModal }) {
  return (
    <section id="programs" className="py-24 bg-brand-subtle">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-brand-hover font-bold tracking-wider uppercase text-sm mb-2 block">
                Our Training
            </span>
          <h2 className="heading-2">
            Programs Designed For Results
          </h2>
          <p className="text-gray-600 mt-4">
            Whether you want to lose weight, build muscle, or just stay fit, we have a scientifically designed program for you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {mockData.programs.map((program, idx) => (
            <div key={idx} className="group bg-white rounded-[32px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 flex flex-col h-full">
              <div className="h-48 overflow-hidden">
                <img 
                  src={program.image} 
                  alt={program.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-brand-dark mb-3">{program.title}</h3>
                <p className="text-gray-500 mb-6 flex-grow text-sm leading-relaxed">
                  {program.description}
                </p>
                <button 
                    onClick={onOpenModal}
                    className="flex items-center gap-2 text-brand-secondary font-bold group-hover:text-brand-dark transition-colors mt-auto"
                >
                  Join Program <ArrowRight size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
