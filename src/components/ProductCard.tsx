import React from 'react';
import { ShoppingBag, ArrowRight, Plus, Minus } from 'lucide-react';
import { Product } from '../data/menu';

interface ProductCardProps {
  key?: React.Key;
  product: Product;
  cartQuantity: number;
  onAdd: (product: Product) => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onClick: (product: Product) => void;
}

export function ProductCard({ product, cartQuantity, onAdd, onUpdateQuantity, onClick }: ProductCardProps) {
  const hasCustomizations = product.customizations && product.customizations.length > 0;

  const handleAddClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAdd(product);
  };

  const handleUpdateQuantity = (e: React.MouseEvent, delta: number) => {
    e.stopPropagation();
    onUpdateQuantity(product.id, delta);
  };

  return (
    <div 
      onClick={() => onClick(product)}
      className={`${product.bgColor} rounded-[2rem] p-4 relative flex flex-col h-[240px] cursor-pointer hover:scale-[1.02] transition-transform`}
    >
      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-sm font-bold shadow-sm z-10">
        ${product.price.toFixed(2)}
      </div>
      
      <div className="flex-1 flex items-center justify-center mt-2 mb-2">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-28 h-28 object-cover rounded-full shadow-lg border-2 border-white/20"
          loading="lazy"
        />
      </div>
      
      <div className="flex justify-between items-end mt-auto">
        <div className="pb-1">
          <h3 className="font-bold text-lg leading-tight mb-1">{product.name}</h3>
          <div className="flex items-center gap-1 text-sm font-medium text-black/60 capitalize">
            <span>{product.category}</span> <ArrowRight className="w-4 h-4" />
          </div>
        </div>
        
        {cartQuantity > 0 && !hasCustomizations ? (
          <div className="bg-black text-white h-10 rounded-2xl flex items-center justify-between px-2 shadow-lg shrink-0" onClick={(e) => e.stopPropagation()}>
            <button 
              onClick={(e) => handleUpdateQuantity(e, -1)}
              className="w-6 h-6 flex items-center justify-center hover:bg-gray-800 rounded-full transition-colors"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-6 text-center font-bold text-sm">{cartQuantity}</span>
            <button 
              onClick={(e) => handleUpdateQuantity(e, 1)}
              className="w-6 h-6 flex items-center justify-center hover:bg-gray-800 rounded-full transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button 
            onClick={handleAddClick}
            className="bg-black text-white w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 shadow-lg hover:bg-gray-800 transition-colors"
          >
            {hasCustomizations ? <Plus className="w-5 h-5" /> : <ShoppingBag className="w-5 h-5" />}
          </button>
        )}
      </div>
    </div>
  );
}
