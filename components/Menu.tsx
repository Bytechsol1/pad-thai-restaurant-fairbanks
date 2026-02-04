import React from 'react';
import { MENU_ITEMS } from '../constants';
import { MenuItem } from '../types';

const MenuCategory: React.FC<{ title: string; items: MenuItem[] }> = ({ title, items }) => {
  if (items.length === 0) return null;

  return (
    <div className="mb-12">
      <h3 className="text-3xl font-serif font-bold text-brand-red mb-6 border-b-2 border-brand-orange/20 pb-2 inline-block">
        {title}
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map((item) => (
          <div key={item.id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 border border-brand-cream">
            <div className="h-48 overflow-hidden">
              <img 
                src={item.imageUrl} 
                alt={item.name} 
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-xl font-bold text-gray-900">{item.name}</h4>
                <span className="text-lg font-bold text-brand-orange">${item.price.toFixed(2)}</span>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                {item.description}
              </p>
              <button className="mt-4 text-sm font-semibold text-brand-red uppercase tracking-wide hover:text-brand-orange transition-colors">
                Order Now &rarr;
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Menu: React.FC = () => {
  const appetizers = MENU_ITEMS.filter(i => i.category === 'Appetizers');
  const soups = MENU_ITEMS.filter(i => i.category === 'Soups');
  const noodles = MENU_ITEMS.filter(i => i.category === 'Noodles');

  return (
    <section id="menu" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">Our Menu</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Experience the vibrant flavors of Thailand. From spicy soups to savory noodles, 
          each dish is prepared with fresh ingredients and authentic spices.
        </p>
      </div>

      <MenuCategory title="Appetizers" items={appetizers} />
      <MenuCategory title="Soups" items={soups} />
      <MenuCategory title="Noodles" items={noodles} />
      
      <div className="text-center mt-12">
        <button className="bg-gray-900 text-white px-8 py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors">
          View Full Menu (PDF)
        </button>
      </div>
    </section>
  );
};

export default Menu;
