import React from 'react';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';
import { mockData } from '../data/mock';

export default function Contact() {
  const { contact } = mockData;

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="bg-brand-subtle rounded-[40px] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
            
            {/* Contact Info */}
            <div className="lg:w-1/3 p-12 bg-brand-dark text-white flex flex-col justify-center">
                <h2 className="text-3xl font-bold mb-8 text-brand-primary">Visit Us Today</h2>
                
                <div className="space-y-8">
                    <div className="flex items-start gap-4">
                        <MapPin className="text-brand-primary shrink-0 mt-1" />
                        <div>
                            <h3 className="font-bold text-lg mb-1">Address</h3>
                            <p className="text-gray-300 leading-relaxed">{contact.address}</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <Phone className="text-brand-primary shrink-0 mt-1" />
                        <div>
                            <h3 className="font-bold text-lg mb-1">Phone</h3>
                            <a href={`tel:${contact.phone}`} className="text-gray-300 hover:text-white transition-colors">
                                {contact.phone}
                            </a>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <Clock className="text-brand-primary shrink-0 mt-1" />
                        <div>
                            <h3 className="font-bold text-lg mb-1">Hours</h3>
                            <p className="text-gray-300">{contact.hours}</p>
                        </div>
                    </div>
                </div>

                <div className="mt-12 pt-12 border-t border-white/10">
                    <h4 className="font-bold text-brand-primary mb-4">Location Code</h4>
                    <p className="text-gray-300 font-mono bg-white/10 p-4 rounded-lg inline-block">
                        XHQ4+XH Bengaluru
                    </p>
                </div>
            </div>

            {/* Map */}
            <div className="lg:w-2/3 min-h-[400px]">
                <iframe 
                    src={contact.mapEmbed}
                    width="100%" 
                    height="100%" 
                    style={{border:0, minHeight: '400px'}} 
                    allowFullScreen="" 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Zurich Fitness Location"
                    className="grayscale hover:grayscale-0 transition-all duration-500"
                ></iframe>
            </div>

        </div>
      </div>
    </section>
  );
}
