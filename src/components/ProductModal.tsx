import React, { useState, useEffect } from 'react';
import { X, Heart, Star, Clock, Flame, Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, Option } from '../data/menu';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, selections: Record<string, Option[]>) => void;
}

export function ProductModal({ product, isOpen, onClose, onAddToCart }: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [selections, setSelections] = useState<Record<string, Option[]>>({});

  useEffect(() => {
    if (product && product.customizations) {
      const initialSelections: Record<string, Option[]> = {};
      product.customizations.forEach(group => {
        const defaults = group.options.filter(o => o.isDefault);
        if (defaults.length > 0) {
          initialSelections[group.id] = defaults;
        } else {
          initialSelections[group.id] = [];
        }
      });
      setSelections(initialSelections);
    } else {
      setSelections({});
    }
    setQuantity(1);
  }, [product]);

  if (!product) return null;

  const handleOptionToggle = (groupId: string, option: Option, maxSelections: number) => {
    setSelections(prev => {
      const current = prev[groupId] || [];
      const isSelected = current.find(o => o.id === option.id);
      
      if (isSelected) {
        return { ...prev, [groupId]: current.filter(o => o.id !== option.id) };
      }
      
      if (maxSelections === 1) {
        return { ...prev, [groupId]: [option] };
      }
      
      if (current.length < maxSelections) {
        return { ...prev, [groupId]: [...current, option] };
      }
      
      return prev;
    });
  };

  const calculateTotal = () => {
    let total = product.price;
    (Object.values(selections) as Option[][]).forEach(selectedOptions => {
      selectedOptions.forEach(option => {
        total += option.price;
      });
    });
    return total * quantity;
  };

  const isAddDisabled = () => {
    if (!product.customizations) return false;
    return product.customizations.some(group => 
      group.required && (!selections[group.id] || selections[group.id].length === 0)
    );
  };

  const handleAdd = () => {
    onAddToCart(product, quantity, selections);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
            onClick={onClose} 
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-lg max-h-[90vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col z-10"
          >
            <div className={`${product.bgColor} pt-8 pb-6 px-6 relative shrink-0`}>
              <button 
                onClick={onClose} 
                className="absolute top-4 right-4 w-10 h-10 bg-white/50 rounded-full flex items-center justify-center backdrop-blur-sm hover:bg-white/80 transition-colors z-10"
              >
                <X className="w-5 h-5" />
              </button>
              <img 
                src={product.image} 
                alt={product.name}
                className="w-48 h-48 object-cover mx-auto mix-blend-multiply drop-shadow-2xl rounded-full" 
              />
            </div>
            
            <div className="px-6 py-6 overflow-y-auto flex-1">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h2 className="text-2xl font-bold mb-1">{product.name}</h2>
                  <p className="text-gray-500 text-sm">Taste the {product.name}, Pure Joy</p>
                </div>
                <button className="w-10 h-10 border border-gray-200 rounded-full flex items-center justify-center shrink-0">
                  <Heart className="w-5 h-5" />
                </button>
              </div>
              <div className="text-2xl font-bold mb-6">${product.price.toFixed(2)}</div>
              
              <div className="flex justify-between items-center mb-6 text-sm font-semibold border-y border-gray-100 py-4">
                <div className="flex items-center gap-1.5">
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" /> {product.rating}
                </div>
                <div className="w-px h-4 bg-gray-200"></div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-5 h-5 text-gray-400" /> {product.time}
                </div>
                <div className="w-px h-4 bg-gray-200"></div>
                <div className="flex items-center gap-1.5">
                  <Flame className="w-5 h-5 text-red-500" /> {product.calories} Kcal
                </div>
              </div>

              <h3 className="font-bold text-lg mb-2">Description</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">{product.description}</p>

              {product.customizations?.map(group => (
                <div key={group.id} className="mb-6">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="font-bold text-lg">{group.name}</h3>
                    {group.required && <span className="text-xs font-bold bg-black text-white px-2 py-1 rounded">Required</span>}
                  </div>
                  <div className="space-y-2">
                    {group.options.map(option => {
                      const isSelected = selections[group.id]?.find(o => o.id === option.id);
                      return (
                        <label 
                          key={option.id} 
                          className={`flex items-center justify-between p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                            isSelected ? 'border-black bg-gray-50' : 'border-gray-100 hover:border-gray-200'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                              isSelected ? 'border-black' : 'border-gray-300'
                            }`}>
                              {isSelected && <div className="w-2.5 h-2.5 bg-black rounded-full" />}
                            </div>
                            <span className="font-medium">{option.name}</span>
                          </div>
                          {option.price > 0 && <span className="text-gray-500">+${option.price.toFixed(2)}</span>}
                          <input 
                            type={group.maxSelections === 1 ? "radio" : "checkbox"}
                            className="hidden"
                            checked={!!isSelected}
                            onChange={() => handleOptionToggle(group.id, option, group.maxSelections)}
                          />
                        </label>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-6 bg-white border-t border-gray-100 flex gap-4 items-center shrink-0">
              <div className="flex items-center bg-gray-100 rounded-full px-4 py-3.5 gap-4">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                  <Minus className="w-5 h-5" />
                </button>
                <span className="font-bold w-6 text-center">{quantity.toString().padStart(2, '0')}</span>
                <button onClick={() => setQuantity(quantity + 1)}>
                  <Plus className="w-5 h-5" />
                </button>
              </div>
              <button 
                onClick={handleAdd} 
                disabled={isAddDisabled()}
                className="flex-1 bg-black text-white rounded-full py-4 font-bold text-lg shadow-xl shadow-black/20 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Add - ${calculateTotal().toFixed(2)}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
