import React from 'react';
import { mockData } from '../data/mock';

export default function Stats() {
  return (
    <section className="bg-brand-dark py-12 relative z-20 -mt-10 mx-4 md:mx-auto max-w-6xl rounded-2xl shadow-xl">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
        {mockData.stats.map((stat, index) => (
          <div key={index} className="p-4">
            <div className="text-4xl md:text-5xl font-bold text-brand-primary mb-2">
              {stat.value}
            </div>
            <div className="text-gray-300 font-medium tracking-wide uppercase text-sm">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
