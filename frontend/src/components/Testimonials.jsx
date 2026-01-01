import React from 'react';
import { Star, Quote, ArrowRight } from 'lucide-react';
import { mockData } from '../data/mock';

export default function Testimonials() {
  return (
    <section id="reviews" className="py-24 bg-white relative overflow-hidden">
        {/* Decorative background circle */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-bg rounded-full -translate-y-1/2 translate-x-1/2 opacity-50 z-0 pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
            <span className="text-brand-hover font-bold tracking-wider uppercase text-sm mb-2 block">
                Testimonials
            </span>
          <h2 className="heading-2">
            What Our Members Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {mockData.testimonials.map((review, idx) => (
            <div key={idx} className="bg-brand-card p-8 rounded-[32px] border border-gray-100 shadow-sm relative">
                <Quote className="absolute top-8 right-8 text-brand-primary/20 w-12 h-12" />
              <div className="flex gap-1 mb-4 text-yellow-400">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>
              <p className="text-gray-600 mb-6 italic leading-relaxed">"{review.text}"</p>
              <div>
                <h4 className="font-bold text-brand-dark">{review.name}</h4>
                <span className="text-sm text-gray-400">Member</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
            <a 
                href="https://www.google.com/search?q=zurich+fitness+rajajinagar+reviews" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-brand-secondary font-semibold hover:underline"
            >
                Read all 131+ reviews on Google <ArrowRight size={16} />
            </a>
        </div>
      </div>
    </section>
  );
}
