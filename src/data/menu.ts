export interface Option {
  id: string;
  name: string;
  price: number;
  isDefault?: boolean;
}

export interface Customization {
  id: string;
  name: string;
  required: boolean;
  maxSelections: number;
  options: Option[];
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number; // For combos
  image: string;
  category: string;
  isMostOrdered?: boolean;
  customizations?: Customization[];
  bgColor: string;
  rating: number;
  time: string;
  calories: number;
}

export const CATEGORIES = [
  { id: 'burger', name: 'Burger', icon: 'ð' },
  { id: 'pizza', name: 'Pizza', icon: 'ð' },
  { id: 'meat', name: 'Meat', icon: 'ð¥©' },
  { id: 'drinks', name: 'Drinks', icon: 'ð¥¤' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'm2',
    name: 'Burger Bang',
    description: 'Burger Bang delivers mouthwatering, freshly grilled burgers packed with flavor. Enjoy juicy patties, fresh toppings, and signature sauces.',
    price: 8.20,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800',
    category: 'burger',
    isMostOrdered: true,
    bgColor: 'bg-brand-green',
    rating: 4.6,
    time: '20-25 min',
    calories: 110,
    customizations: [
      {
        id: 'c2',
        name: 'Meat Temperature',
        required: true,
        maxSelections: 1,
        options: [
          { id: 't1', name: 'Medium Rare', price: 0, isDefault: true },
          { id: 't2', name: 'Medium', price: 0 },
          { id: 't3', name: 'Medium Well', price: 0 },
        ]
      }
    ]
  },
  {
    id: 'p1',
    name: 'Pizza Margarita',
    description: 'Classic delight with 100% real mozzarella cheese, fresh tomato sauce, and basil on a hand-tossed crust.',
    price: 8.10,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800',
    category: 'pizza',
    isMostOrdered: true,
    bgColor: 'bg-brand-blue',
    rating: 4.8,
    time: '25-30 min',
    calories: 250,
  },
  {
    id: 'm3',
    name: 'Steak Frites',
    description: 'Grilled flank steak with garlic herb butter and crispy shoestring fries.',
    price: 14.50,
    image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&q=80&w=800',
    category: 'meat',
    bgColor: 'bg-brand-orange',
    rating: 4.9,
    time: '30-35 min',
    calories: 450,
  },
  {
    id: 'd1',
    name: 'Fresh Lemonade',
    description: 'Ice cold, freshly squeezed lemons with a hint of mint.',
    price: 3.50,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800',
    category: 'drinks',
    bgColor: 'bg-brand-pink',
    rating: 4.5,
    time: '5-10 min',
    calories: 80,
  }
];
