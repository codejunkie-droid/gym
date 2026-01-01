import React from 'react';
import { mockData } from '../data/mock';

export default function Gallery() {
  return (
    <section className="py-24 bg-brand-dark text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
                <span className="text-brand-primary font-bold tracking-wider uppercase text-sm mb-2 block">
                    Gallery
                </span>
                <h2 className="text-3xl md:text-5xl font-bold text-white">Inside The Gym</h2>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {mockData.gallery.map((img, idx) => (
            <div key={idx} className={`relative group overflow-hidden rounded-2xl ${idx === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}>
              <img 
                src={img} 
                alt={`Gallery ${idx}`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 aspect-square md:aspect-auto"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-brand-primary font-bold tracking-widest uppercase">View</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
