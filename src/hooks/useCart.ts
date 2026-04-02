import { useState, useEffect } from 'react';
import { Product, Option } from '../data/menu';

export interface CartItem {
  id: string; // unique id for cart item instance
  product: Product;
  quantity: number;
  selections: Record<string, Option[]>; // customizationId -> selected options
  itemTotal: number;
}

export function useCart() {
  const [items, setItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('restaurant_cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('restaurant_cart', JSON.stringify(items));
  }, [items]);

  const addToCart = (product: Product, quantity: number, selections: Record<string, Option[]>) => {
    // Calculate item total
    let optionsTotal = 0;
    (Object.values(selections) as Option[][]).forEach(opts => {
      opts.forEach(opt => {
        optionsTotal += opt.price;
      });
    });
    const itemTotal = (product.price + optionsTotal) * quantity;

    // Check if identical item exists
    const existingIndex = items.findIndex(item => {
      if (item.product.id !== product.id) return false;
      // Deep compare selections
      const sel1 = JSON.stringify(item.selections);
      const sel2 = JSON.stringify(selections);
      return sel1 === sel2;
    });

    if (existingIndex >= 0) {
      const newItems = [...items];
      newItems[existingIndex].quantity += quantity;
      newItems[existingIndex].itemTotal = (product.price + optionsTotal) * newItems[existingIndex].quantity;
      setItems(newItems);
    } else {
      setItems([...items, {
        id: Math.random().toString(36).substr(2, 9),
        product,
        quantity,
        selections,
        itemTotal
      }]);
    }
  };

  const updateQuantity = (id: string, delta: number) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const newQuantity = Math.max(0, item.quantity + delta);
        const unitPrice = item.itemTotal / item.quantity;
        return { ...item, quantity: newQuantity, itemTotal: unitPrice * newQuantity };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeFromCart = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const clearCart = () => setItems([]);

  const subtotal = items.reduce((sum, item) => sum + item.itemTotal, 0);
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + tax;

  return { items, addToCart, updateQuantity, removeFromCart, clearCart, subtotal, tax, total };
}
