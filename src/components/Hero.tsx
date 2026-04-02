import React from 'react';
import { ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative pt-24 pb-16 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="max-w-3xl">
        <h1 className="text-5xl md:text-7xl font-serif font-medium text-ink-900 leading-tight mb-6">
          Elevated dining,<br />enjoyed at home.
        </h1>
        <p className="text-lg md:text-xl text-ink-600 mb-10 max-w-xl">
          Experience our signature dishes crafted with seasonal ingredients, ready for pickup in 20 minutes.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="inline-flex items-center justify-center px-8 py-4 bg-ink-900 text-cream-50 rounded-full font-medium text-lg shadow-lg">
            <span className="relative flex h-3 w-3 mr-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rust-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-rust-500"></span>
            </span>
            Takeaway Active
          </div>
          <a 
            href="https://doordash.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-4 bg-cream-200 text-ink-900 rounded-full font-medium text-lg hover:bg-cream-300 transition-colors"
          >
            Delivery via DoorDash
            <ArrowRight className="ml-2 w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
