import React from 'react';
import { Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white pt-16 pb-8 border-t border-white/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
                <a href="#" className="text-2xl font-bold tracking-tighter mb-4 block">
                ZURICH<span className="text-brand-primary">FITNESS</span>
                </a>
                <p className="text-gray-400 max-w-sm mb-6">
                    Rajajinagar's premier fitness destination. Join our community and achieve your fitness goals with expert guidance and premium facilities.
                </p>
                <div className="flex gap-4">
                    <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-brand-primary hover:text-brand-dark transition-all">
                        <Instagram size={20} />
                    </a>
                    <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-brand-primary hover:text-brand-dark transition-all">
                        <Facebook size={20} />
                    </a>
                    <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-brand-primary hover:text-brand-dark transition-all">
                        <Twitter size={20} />
                    </a>
                </div>
            </div>

            <div>
                <h4 className="font-bold text-lg mb-6">Quick Links</h4>
                <ul className="space-y-4 text-gray-400">
                    <li><a href="#about" className="hover:text-brand-primary transition-colors">About Us</a></li>
                    <li><a href="#programs" className="hover:text-brand-primary transition-colors">Programs</a></li>
                    <li><a href="#reviews" className="hover:text-brand-primary transition-colors">Testimonials</a></li>
                    <li><a href="#contact" className="hover:text-brand-primary transition-colors">Contact</a></li>
                </ul>
            </div>

            <div>
                <h4 className="font-bold text-lg mb-6">Programs</h4>
                <ul className="space-y-4 text-gray-400">
                    <li><a href="#" className="hover:text-brand-primary transition-colors">Personal Training</a></li>
                    <li><a href="#" className="hover:text-brand-primary transition-colors">Weight Loss</a></li>
                    <li><a href="#" className="hover:text-brand-primary transition-colors">Muscle Building</a></li>
                    <li><a href="#" className="hover:text-brand-primary transition-colors">Group Classes</a></li>
                </ul>
            </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
            <p>© {new Date().getFullYear()} Zurich Fitness. All rights reserved.</p>
            <div className="flex gap-6">
                <a href="#" className="hover:text-white">Privacy Policy</a>
                <a href="#" className="hover:text-white">Terms of Service</a>
            </div>
        </div>
      </div>
    </footer>
  );
}
