export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  price: number;
  category: 'Appetizers' | 'Soups' | 'Noodles' | 'Curry' | 'Entrees';
  imageUrl: string;
}

export interface BusinessInfo {
  name: string;
  address: string;
  cityStateZip: string;
  phone: string;
  hours: {
    weekdays: string;
    sunday: string;
  };
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
}
