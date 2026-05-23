'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

interface Product {
  id: string;
  name: string;
  price: number;
  rating: number;
  image?: string;
  color?: string;
}

interface RelatedProductsProps {
  products: Product[];
}

const DEFAULT_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Premium Essentials Pack',
    price: 79.99,
    rating: 4.8,
    color: '#ec4899',
  },
  {
    id: '2',
    name: 'Classic Accessories Set',
    price: 89.99,
    rating: 4.6,
    color: '#f59e0b',
  },
  {
    id: '3',
    name: 'Elite Collection Item',
    price: 129.99,
    rating: 4.9,
    color: '#8b5cf6',
  },
  {
    id: '4',
    name: 'Deluxe Bundle',
    price: 149.99,
    rating: 4.7,
    color: '#10b981',
  },
  {
    id: '5',
    name: 'Premium Classic',
    price: 99.99,
    rating: 4.8,
    color: '#06b6d4',
  },
];

export function RelatedProducts({ products = DEFAULT_PRODUCTS }: RelatedProductsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-foreground">You Might Also Like</h2>
        <div className="flex gap-2">
          <button
            onClick={() => scroll('left')}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <ChevronLeft size={20} className="text-foreground" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <ChevronRight size={20} className="text-foreground" />
          </button>
        </div>
      </div>

      {/* Carousel */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-4 scroll-smooth scrollbar-hide"
      >
        <AnimatePresence>
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
              className="flex-shrink-0 w-72 group cursor-pointer"
            >
              <motion.div
                whileHover={{ y: -8 }}
                className="bg-gradient-to-br rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 h-72 flex flex-col"
                style={{
                  backgroundImage: `linear-gradient(135deg, ${product.color || '#3b82f6'}33 0%, ${product.color || '#3b82f6'}11 100%)`,
                }}
              >
              {/* Product Image Area */}
              <div className="flex-1 flex items-center justify-center p-6 bg-gradient-to-b from-transparent to-white/10">
                <div className="text-6xl group-hover:scale-110 transition-transform duration-300">
                  📦
                </div>
              </div>

              {/* Product Info */}
              <div className="p-4 bg-white border-t border-slate-200">
                <h3 className="font-semibold text-foreground text-sm line-clamp-2 mb-2">
                  {product.name}
                </h3>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-lg font-bold text-foreground">
                      ${product.price.toFixed(2)}
                    </p>
                    <div className="flex items-center gap-1 mt-1">
                      <span className="text-xs text-yellow-500 font-semibold">
                        ★ {product.rating}
                      </span>
                    </div>
                  </div>

                  <button className="p-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors opacity-0 group-hover:opacity-100 transform group-hover:translate-y-0 translate-y-2 transition-all duration-300">
                    <ChevronRight size={16} />
                  </button>
                </div>
                </div>
              </motion.div>
            </motion.div>
            ))}
        </AnimatePresence>
      </div>

      {/* Scrollbar Hide CSS */}
      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
