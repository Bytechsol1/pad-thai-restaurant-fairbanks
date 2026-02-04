import React from 'react';
import { MapPin, Clock } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <div className="relative h-[600px] w-full bg-brand-dark overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?auto=format&fit=crop&q=80&w=1920" 
          alt="Thai Food Spread" 
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-center text-center text-white">
        <span className="text-brand-orange font-bold tracking-widest uppercase mb-2 animate-fade-in-up">Welcome to</span>
        <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 text-white drop-shadow-2xl animate-fade-in-up delay-100">
          {BUSINESS_INFO.name}
        </h1>
        <p className="text-xl md:text-2xl mb-8 font-light tracking-wide max-w-2xl text-gray-100 animate-fade-in-up delay-200">
          Experience the authentic taste of Thailand in the heart of Fairbanks. Fresh ingredients, bold spices, and warm hospitality.
        </p>

        <div className="flex flex-col md:flex-row gap-6 text-sm md:text-base mb-10 animate-fade-in-up delay-300">
          <div className="flex items-center justify-center gap-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm border border-white/10">
            <Clock className="w-5 h-5 text-brand-orange" />
            <span>Open Today: 11:00 am - 9:30 pm</span>
          </div>
          <div className="flex items-center justify-center gap-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm border border-white/10">
             <MapPin className="w-5 h-5 text-brand-orange" />
             <span>{BUSINESS_INFO.address}, Fairbanks</span>
          </div>
        </div>

        <div className="flex gap-4 animate-fade-in-up delay-500">
          <a href="#menu" className="bg-brand-orange hover:bg-orange-600 text-white px-8 py-4 rounded-full font-bold transition-all shadow-lg hover:shadow-orange-600/30 transform hover:-translate-y-1">
            View Our Menu
          </a>
          <a href="#reviews" className="bg-transparent border-2 border-white hover:bg-white hover:text-brand-dark text-white px-8 py-4 rounded-full font-bold transition-all transform hover:-translate-y-1">
            Read Reviews
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
