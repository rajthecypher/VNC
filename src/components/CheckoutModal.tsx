import React, { useState } from 'react';
import { X, Check, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  total: number;
  onSuccess: () => void;
}

export function CheckoutModal({ isOpen, onClose, total, onSuccess }: CheckoutModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        onSuccess();
        setIsSuccess(false);
      }, 2000);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-ink-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-md bg-cream-50 rounded-3xl overflow-hidden shadow-2xl relative"
            >
              {!isSuccess && (
                <button 
                  onClick={onClose}
                  className="absolute top-4 right-4 w-10 h-10 bg-cream-100 rounded-full flex items-center justify-center text-ink-900 hover:bg-cream-200 transition-colors z-10"
                >
                  <X className="w-5 h-5" />
                </button>
              )}

              {isSuccess ? (
                <div className="p-12 text-center flex flex-col items-center">
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                    <Check className="w-10 h-10" />
                  </div>
                  <h2 className="text-3xl font-serif font-medium text-ink-900 mb-2">Order Confirmed!</h2>
                  <p className="text-ink-600">We're preparing your food. It will be ready in ~20 minutes.</p>
                </div>
              ) : (
                <div className="p-8">
                  <h2 className="text-3xl font-serif font-medium text-ink-900 mb-2">Checkout</h2>
                  <p className="text-ink-600 mb-8">Complete your order for pickup.</p>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label className="block text-sm font-medium text-ink-900 mb-1">Name</label>
                      <input 
                        required
                        type="text" 
                        className="w-full h-12 px-4 rounded-xl border border-cream-300 bg-cream-50 focus:outline-none focus:border-ink-900 focus:ring-1 focus:ring-ink-900 transition-shadow"
                        placeholder="Jane Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-ink-900 mb-1">Phone Number</label>
                      <input 
                        required
                        type="tel" 
                        className="w-full h-12 px-4 rounded-xl border border-cream-300 bg-cream-50 focus:outline-none focus:border-ink-900 focus:ring-1 focus:ring-ink-900 transition-shadow"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                    
                    <div className="bg-cream-100 p-4 rounded-xl flex items-start gap-3 mt-6">
                      <Clock className="w-5 h-5 text-rust-500 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-ink-900">Pickup Time</h4>
                        <p className="text-sm text-ink-600">ASAP (approx. 20 mins)</p>
                      </div>
                    </div>

                    <button 
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-ink-900 text-cream-50 h-14 rounded-full font-medium text-lg flex items-center justify-center gap-2 hover:bg-ink-800 transition-colors mt-8 disabled:opacity-70"
                    >
                      {isSubmitting ? (
                        <span className="w-6 h-6 border-2 border-cream-50 border-t-transparent rounded-full animate-spin"></span>
                      ) : (
                        `Pay $${total.toFixed(2)}`
                      )}
                    </button>
                  </form>
                </div>
              )}
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
