'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useCart } from '@/lib/store';
import { cn } from '@/lib/utils';

interface ProductInfoPanelProps {
  productId: string;
  title: string;
  price: number;
  rating: number;
  reviews: number;
  description: string;
  onAddToCart?: () => void;
}

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const COLORS = [
  { name: 'Blue', value: '#2563eb' },
  { name: 'Black', value: '#1f2937' },
  { name: 'White', value: '#f5f5f5' },
  { name: 'Navy', value: '#001f3f' },
];

export function ProductInfoPanel({
  productId,
  title,
  price,
  rating,
  reviews,
  description,
  onAddToCart,
}: ProductInfoPanelProps) {
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('Blue');
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const { addItem, openCart } = useCart();

  const handleAddToCart = () => {
    const colorObj = COLORS.find((c) => c.name === selectedColor);
    addItem({
      id: `${productId}-${selectedSize}-${selectedColor}`,
      name: title,
      price,
      image: '/images/product-thumbnail.jpg',
      size: selectedSize,
      color: selectedColor,
      quantity,
    });
    openCart();
    onAddToCart?.();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="flex flex-col gap-6"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-foreground mb-2">{title}</h1>
        <div className="flex items-center gap-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <span
                key={i}
                className={cn(
                  'text-lg',
                  i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'
                )}
              >
                ★
              </span>
            ))}
          </div>
          <span className="text-sm text-muted-foreground">
            {rating} ({reviews} reviews)
          </span>
        </div>
      </motion.div>

      {/* Price */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <span className="text-4xl font-bold text-foreground">
          ${price.toFixed(2)}
        </span>
        <p className="text-sm text-muted-foreground mt-1">
          Free shipping on orders over $100
        </p>
      </motion.div>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25, duration: 0.5 }}
        className="text-sm text-muted-foreground leading-relaxed">
        {description}
      </motion.p>

      {/* Size Selection */}
      <div>
        <label className="text-sm font-semibold text-foreground mb-3 block">
          Size
        </label>
        <div className="flex gap-2 flex-wrap">
          {SIZES.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={cn(
                'px-4 py-2 rounded-md border text-sm font-medium transition-all duration-200',
                selectedSize === size
                  ? 'bg-blue-600 text-white border-blue-600 shadow-lg'
                  : 'bg-white text-foreground border-slate-200 hover:border-slate-300'
              )}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Color Selection */}
      <div>
        <label className="text-sm font-semibold text-foreground mb-3 block">
          Color
        </label>
        <div className="flex gap-3">
          {COLORS.map((color) => (
            <button
              key={color.name}
              onClick={() => setSelectedColor(color.name)}
              className={cn(
                'w-10 h-10 rounded-full border-2 transition-all duration-200',
                selectedColor === color.name
                  ? 'border-blue-600 shadow-lg scale-110'
                  : 'border-gray-300 hover:border-gray-400'
              )}
              style={{ backgroundColor: color.value }}
              title={color.name}
            />
          ))}
        </div>
      </div>

      {/* Quantity */}
      <div>
        <label className="text-sm font-semibold text-foreground mb-3 block">
          Quantity
        </label>
        <div className="flex items-center gap-2 border border-slate-200 rounded-md w-fit">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="px-4 py-2 hover:bg-slate-50 transition-colors"
          >
            −
          </button>
          <span className="px-4 py-2 font-medium text-foreground">
            {quantity}
          </span>
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="px-4 py-2 hover:bg-slate-50 transition-colors"
          >
            +
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.5 }}
        className="flex gap-3 pt-4"
      >
        <motion.button
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAddToCart}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg"
        >
          Add to Cart
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => setIsWishlisted(!isWishlisted)}
          className={cn(
            'p-3 rounded-lg border transition-all duration-200',
            isWishlisted
              ? 'bg-red-50 border-red-300 text-red-600'
              : 'bg-white border-slate-200 text-slate-400 hover:border-slate-300'
          )}
        >
          <motion.div
            animate={{ scale: isWishlisted ? 1.2 : 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          >
            <Heart
              size={20}
              className={isWishlisted ? 'fill-red-600' : ''}
              style={{
                color: isWishlisted ? '#dc2626' : 'currentColor',
              }}
            />
          </motion.div>
        </motion.button>
      </motion.div>

      {/* Trust Badges */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.45, duration: 0.5 }}
        className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-200"
      >
        <div className="text-center">
          <p className="text-sm font-semibold text-foreground">✓ Authentic</p>
          <p className="text-xs text-muted-foreground">Guaranteed</p>
        </div>
        <div className="text-center">
          <p className="text-sm font-semibold text-foreground">✓ Fast Delivery</p>
          <p className="text-xs text-muted-foreground">2-3 Days</p>
        </div>
        <div className="text-center">
          <p className="text-sm font-semibold text-foreground">✓ Easy Returns</p>
          <p className="text-xs text-muted-foreground">30 Days</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
