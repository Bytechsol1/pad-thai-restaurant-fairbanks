import React from 'react';
import Hero from './components/Hero';
import Menu from './components/Menu';
import InfoReviews from './components/InfoReviews';
import AIChat from './components/AIChat';
import { Utensils } from 'lucide-react';
import { BUSINESS_INFO } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen font-sans bg-brand-cream text-gray-800">
      {/* Navigation */}
      <nav className="sticky top-0 z-30 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-2 group cursor-pointer">
              <div className="bg-brand-orange p-2 rounded-lg group-hover:bg-brand-dark transition-colors">
                 <Utensils className="h-6 w-6 text-white" />
              </div>
              <span className="font-serif font-bold text-xl md:text-2xl text-gray-900 tracking-tight group-hover:text-brand-orange transition-colors">
                {BUSINESS_INFO.name}
              </span>
            </div>
            <div className="hidden md:flex gap-8 font-medium text-gray-600">
              <a href="#" className="hover:text-brand-orange transition-colors">Home</a>
              <a href="#menu" className="hover:text-brand-orange transition-colors">Menu</a>
              <a href="#reviews" className="hover:text-brand-orange transition-colors">Reviews</a>
              <a href="#contact" className="hover:text-brand-orange transition-colors">Contact</a>
            </div>
            <a href={`tel:${BUSINESS_INFO.phone.replace(/\D/g,'')}`} className="bg-brand-dark text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-brand-orange transition-colors shadow-lg">
              Order Online
            </a>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        <Hero />
        <Menu />
        
        {/* Gallery Strip (Visual break) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0.5">
          {[
            "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&q=80&w=600",
            "https://images.unsplash.com/photo-1563532822-c9a17382029d?auto=format&fit=crop&q=80&w=600",
            "https://images.unsplash.com/photo-1628294895950-98052523e036?auto=format&fit=crop&q=80&w=600",
            "https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&q=80&w=600"
          ].map((url, idx) => (
             <div key={idx} className="h-64 overflow-hidden relative group">
                <img 
                  src={url} 
                  alt="Gallery" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="bg-white/90 text-brand-dark px-4 py-2 rounded-full font-bold text-sm">View</span>
                </div>
             </div>
          ))}
        </div>

        <div id="contact">
          <InfoReviews />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-brand-dark text-white py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-serif font-bold mb-2 text-brand-orange">{BUSINESS_INFO.name}</h3>
            <p className="text-gray-400">Authentic Thai Cuisine in Fairbanks, AK</p>
          </div>
          <div className="flex flex-col md:flex-row gap-6 text-gray-400 text-sm">
             <span className="hidden md:inline text-gray-600">|</span>
             <span>&copy; {new Date().getFullYear()} All rights reserved.</span>
             <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
             <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>

      {/* AI Assistant */}
      <AIChat />
    </div>
  );
};

export default App;
