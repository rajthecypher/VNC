import React from 'react';
import { Beef, Pizza, Drumstick, CupSoda } from 'lucide-react';
import { CATEGORIES } from '../data/menu';

interface CategoryNavProps {
  activeCategory: string;
  onSelect: (id: string) => void;
}

const iconMap: Record<string, React.ReactNode> = {
  'Beef': <Beef className="w-5 h-5" />,
  'Pizza': <Pizza className="w-5 h-5" />,
  'Drumstick': <Drumstick className="w-5 h-5" />,
  'CupSoda': <CupSoda className="w-5 h-5" />,
};

export function CategoryNav({ activeCategory, onSelect }: CategoryNavProps) {
  return (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Category</h2>
        <button className="text-sm text-gray-500 font-medium">See All</button>
      </div>
      <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2">
        {CATEGORIES.map(category => {
          const isActive = activeCategory === category.id;
          return (
            <button
              key={category.id}
              onClick={() => onSelect(category.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full whitespace-nowrap font-semibold transition-colors ${
                isActive 
                  ? 'bg-brand-green text-black' 
                  : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              <span className={isActive ? 'text-black' : 'text-gray-500'}>
                {iconMap[category.icon]}
              </span>
              {category.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
