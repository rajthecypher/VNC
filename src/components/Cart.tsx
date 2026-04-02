import React from 'react';
import { ShoppingBag, Plus, Minus, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from '../hooks/useCart';
import { Option } from '../data/menu';

interface CartProps {
  items: CartItem[];
  updateQuantity: (id: string, delta: number) => void;
  removeFromCart: (id: string) => void;
  subtotal: number;
  tax: number;
  total: number;
  onCheckout: () => void;
}

export function Cart({ items, updateQuantity, removeFromCart, subtotal, tax, total, onCheckout }: CartProps) {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <ShoppingBag className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="text-xl font-bold mb-2">Your cart is empty</h3>
        <p className="text-gray-500">Add some delicious items to get started.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="p-6 border-b border-gray-100 flex items-center justify-between">
        <h2 className="text-2xl font-bold">Your Order</h2>
        <span className="bg-black text-white px-3 py-1 rounded-full text-sm font-semibold">
          {itemCount} items
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        <AnimatePresence initial={false}>
          {items.map(item => (
            <motion.div 
              key={item.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex gap-4"
            >
              <div className={`${item.product.bgColor} w-20 h-20 rounded-2xl overflow-hidden shrink-0 flex items-center justify-center p-2`}>
                <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover mix-blend-multiply drop-shadow-md rounded-full" />
              </div>
              
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-bold leading-tight pr-4">{item.product.name}</h4>
                  <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-500 transition-colors">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                
                {(Object.values(item.selections) as Option[][]).flat().length > 0 && (
                  <p className="text-xs text-gray-500 mb-2 line-clamp-2">
                    {(Object.values(item.selections) as Option[][]).flat().map(o => o.name).join(', ')}
                  </p>
                )}
                
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center bg-gray-100 rounded-full">
                    <button 
                      onClick={() => updateQuantity(item.id, -1)}
                      className="w-8 h-8 flex items-center justify-center text-black hover:bg-gray-200 rounded-l-full transition-colors"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-6 text-center font-bold text-sm">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, 1)}
                      className="w-8 h-8 flex items-center justify-center text-black hover:bg-gray-200 rounded-r-full transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <span className="font-bold">${item.itemTotal.toFixed(2)}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="p-6 bg-white border-t border-gray-100">
        <div className="space-y-2 mb-6">
          <div className="flex justify-between text-gray-500 text-sm font-medium">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-gray-500 text-sm font-medium">
            <span>Tax (8%)</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-xl font-bold pt-4 border-t border-gray-100 mt-4">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
        
        <button 
          onClick={onCheckout}
          className="w-full bg-black text-white h-14 rounded-full font-bold text-lg flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors shadow-xl shadow-black/20"
        >
          Checkout
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
