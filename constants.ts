import { MenuItem, BusinessInfo, Review } from './types';

export const BUSINESS_INFO: BusinessInfo = {
  name: "Pad Thai Restaurant",
  address: "3400 College Rd",
  cityStateZip: "Fairbanks, AK 99709",
  phone: "(907) 479-1251",
  hours: {
    weekdays: "Mon - Sat: 11:00 am - 9:30 pm",
    sunday: "Sun: 12:00 pm - 9:30 pm"
  }
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'app-1',
    name: "Crab Rangoon",
    price: 8.95,
    category: 'Appetizers',
    description: "Crispy wontons filled with a creamy mixture of crab meat and cream cheese. Served with sweet chili sauce.",
    imageUrl: "https://images.unsplash.com/photo-1541544537156-2150d3a52f49?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 'app-2',
    name: "The Sampler",
    price: 12.95,
    category: 'Appetizers',
    description: "A delightful assortment of spring rolls, chicken satay, and dumplings.",
    imageUrl: "https://images.unsplash.com/photo-1626804475297-411dbe636259?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 'soup-1',
    name: "Tom Kha (Coconut Soup)",
    price: 13.95,
    category: 'Soups',
    description: "A rich and creamy coconut milk soup with galangal, lemongrass, kaffir lime leaves, and mushrooms.",
    imageUrl: "https://images.unsplash.com/photo-1548943487-a2e4e43b485c?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 'soup-2',
    name: "Tom Yum (Spicy & Sour)",
    price: 13.95,
    category: 'Soups',
    description: "Traditional spicy and sour soup with exotic herbs, mushrooms, tomatoes, and cilantro.",
    imageUrl: "https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 'noodle-1',
    name: "Drunken Noodles",
    price: 13.95,
    category: 'Noodles',
    description: "Spicy stir-fried wide rice noodles with basil, bell peppers, onions, and chili paste.",
    imageUrl: "https://images.unsplash.com/photo-1626804475315-1874d17e36c4?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 'noodle-2',
    name: "Pad See Eww",
    price: 13.95,
    category: 'Noodles',
    description: "Stir-fried wide rice noodles with egg, broccoli, carrots, and sweet soy sauce.",
    imageUrl: "https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&q=80&w=800"
  }
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: 'r1',
    author: "Sarah Jenkins",
    rating: 5,
    text: "The Drunken Noodles are absolutely incredible! Perfect amount of spice and the noodles were cooked to perfection. Best Thai place in Fairbanks hands down.",
    date: "2 days ago"
  },
  {
    id: 'r2',
    author: "Michael Chen",
    rating: 4,
    text: "Great atmosphere and friendly service. The Tom Kha soup was very authentic. A bit busy on Friday nights, but worth the wait.",
    date: "1 week ago"
  },
  {
    id: 'r3',
    author: "Jessica Alverez",
    rating: 5,
    text: "Love the Crab Rangoon here! It's always fresh and crispy. The staff is super attentive. Highly recommend!",
    date: "2 weeks ago"
  }
];
