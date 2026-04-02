import React, { useState, useEffect } from 'react';
import { ShoppingBag, X, MapPin, ChevronDown, Search, SlidersHorizontal, Home, Bookmark, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CATEGORIES, PRODUCTS, Product } from './data/menu';
import { useCart } from './hooks/useCart';
import { CategoryNav } from './components/CategoryNav';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { Cart } from './components/Cart';
import { CheckoutModal } from './components/CheckoutModal';

export default function App() {
  const cart = useCart();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0].id);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckoutSuccess = () => {
    cart.clearCart();
    setIsCheckoutOpen(false);
    setIsCartOpen(false);
  };

  const handleAddClick = (product: Product) => {
    if (product.customizations && product.customizations.length > 0) {
      setSelectedProduct(product);
    } else {
      cart.addToCart(product, 1, {});
    }
  };

  const getCartQuantity = (productId: string) => {
    return cart.items
      .filter(item => item.product.id === productId)
      .reduce((sum, item) => sum + item.quantity, 0);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    const item = cart.items.find(item => item.product.id === productId);
    if (item) {
      cart.updateQuantity(item.id, delta);
    }
  };

  const filteredProducts = PRODUCTS.filter(p => p.category === activeCategory);
  
  const searchResults = searchQuery.trim() === '' 
    ? [] 
    : PRODUCTS.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );

  return (
    <div className="min-h-screen bg-white pb-24 lg:pb-0 lg:flex">
      {/* Main Content Area */}
      <div className="flex-1 lg:pr-[400px]">
        <main className="max-w-md mx-auto lg:max-w-7xl px-6 py-8 lg:py-12">
          
          {/* Header */}
          <header className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-3">
              <img src="https://i.pravatar.cc/150?img=11" alt="Profile" className="w-12 h-12 rounded-full border-2 border-gray-100" />
              <div>
                <p className="text-xs text-gray-500">Location</p>
                <div className="flex items-center gap-1 font-semibold text-sm">
                  <MapPin className="w-4 h-4 text-black" /> New York <ChevronDown className="w-4 h-4" />
                </div>
              </div>
            </div>
            <button 
              onClick={() => setIsCartOpen(true)} 
              className="w-12 h-12 border border-gray-200 rounded-full flex items-center justify-center relative lg:hidden"
            >
              <ShoppingBag className="w-5 h-5" />
              {itemCount > 0 && <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-black rounded-full"></span>}
            </button>
          </header>

          {/* Hero Text */}
          <h1 className="text-3xl font-bold leading-tight mb-6">
            Get Your Favorite<br/>Dishes Delivered Fresh
          </h1>

          {/* Search */}
          <div className="flex gap-4 mb-8 relative z-30">
            <div className="flex-1 relative">
              <div className="bg-gray-50 rounded-full flex items-center px-4 h-12 border border-gray-100 focus-within:border-black focus-within:ring-1 focus-within:ring-black transition-all">
                <Search className="w-5 h-5 text-gray-400 mr-2" />
                <input 
                  type="text" 
                  placeholder="Search" 
                  className="bg-transparent outline-none w-full text-sm font-medium" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery('')} className="p-1 hover:bg-gray-200 rounded-full transition-colors">
                    <X className="w-4 h-4 text-gray-400" />
                  </button>
                )}
              </div>
              
              {/* Autocomplete Dropdown */}
              <AnimatePresence>
                {isSearchFocused && searchQuery.trim() !== '' && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50"
                  >
                    {searchResults.length > 0 ? (
                      <ul className="max-h-64 overflow-y-auto py-2">
                        {searchResults.map(product => (
                          <li key={product.id}>
                            <button 
                              className="w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center gap-3 transition-colors"
                              onClick={() => {
                                setSelectedProduct(product);
                                setSearchQuery('');
                                setIsSearchFocused(false);
                              }}
                            >
                              <img src={product.image} alt={product.name} className="w-10 h-10 rounded-full object-cover bg-gray-100 shrink-0" />
                              <div className="flex-1 overflow-hidden">
                                <div className="font-bold text-sm text-black truncate">{product.name}</div>
                                <div className="text-xs text-gray-500 truncate">{product.description}</div>
                              </div>
                              <div className="font-bold text-sm shrink-0">${product.price.toFixed(2)}</div>
                            </button>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="p-4 text-center text-sm text-gray-500">
                        No results found for "{searchQuery}"
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <button className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center border border-gray-100 shrink-0">
              <SlidersHorizontal className="w-5 h-5" />
            </button>
          </div>

          {/* Promo Banner */}
          <div className="bg-brand-green rounded-[2rem] p-6 flex items-center justify-between mb-8 relative overflow-hidden h-40">
            <div className="z-10 relative">
              <h2 className="text-xl font-bold mb-4 max-w-[160px] leading-tight">Order a set With 40% discount</h2>
              <button className="bg-black text-white px-6 py-2.5 rounded-full text-sm font-semibold">Order Now</button>
            </div>
            <div className="absolute left-1/2 top-4 w-12 h-12 bg-white/40 rotate-45"></div>
            <img 
              src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=400" 
              className="w-48 h-48 object-cover absolute -right-8 -bottom-8 mix-blend-multiply drop-shadow-2xl rounded-full" 
              alt="Promo"
            />
          </div>

          <CategoryNav activeCategory={activeCategory} onSelect={setActiveCategory} />
          
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Popular Food</h2>
            <button className="text-sm text-gray-500 font-medium">See All</button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                cartQuantity={getCartQuantity(product.id)}
                onAdd={handleAddClick}
                onUpdateQuantity={handleUpdateQuantity}
                onClick={(p) => {
                  if (p.customizations && p.customizations.length > 0) {
                    setSelectedProduct(p);
                  }
                }} 
              />
            ))}
          </div>
        </main>
      </div>

      {/* Desktop Persistent Cart Sidebar */}
      <aside className="hidden lg:block fixed top-0 right-0 w-[400px] h-screen bg-gray-50 border-l border-gray-200 shadow-2xl z-40">
        <Cart 
          {...cart} 
          onCheckout={() => setIsCheckoutOpen(true)} 
        />
      </aside>

      {/* Mobile Bottom Navigation */}
      <div className="fixed bottom-6 left-6 right-6 bg-black text-white rounded-full h-16 flex items-center justify-around px-2 z-40 shadow-2xl shadow-black/30 lg:hidden">
        <button className="w-12 h-12 flex items-center justify-center bg-white text-black rounded-full">
          <Home className="w-6 h-6" />
        </button>
        <button onClick={() => setIsCartOpen(true)} className="w-12 h-12 flex items-center justify-center relative">
          <ShoppingBag className="w-6 h-6" />
          {itemCount > 0 && <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full"></span>}
        </button>
        <button className="w-12 h-12 flex items-center justify-center text-gray-400 hover:text-white transition-colors">
          <Search className="w-6 h-6" />
        </button>
        <button className="w-12 h-12 flex items-center justify-center text-gray-400 hover:text-white transition-colors">
          <Bookmark className="w-6 h-6" />
        </button>
        <button className="w-12 h-12 flex items-center justify-center text-gray-400 hover:text-white transition-colors">
          <User className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 lg:hidden"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 h-[85vh] bg-white rounded-t-3xl z-50 flex flex-col overflow-hidden shadow-2xl lg:hidden"
            >
              <button 
                onClick={() => setIsCartOpen(false)}
                className="absolute top-4 right-4 w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-black z-10"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="pt-4 h-full">
                <Cart 
                  {...cart} 
                  onCheckout={() => {
                    setIsCartOpen(false);
                    setIsCheckoutOpen(true);
                  }} 
                />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Modals */}
      <ProductModal 
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={cart.addToCart}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        total={cart.total}
        onSuccess={handleCheckoutSuccess}
      />
    </div>
  );
}

