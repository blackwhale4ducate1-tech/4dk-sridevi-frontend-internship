'use client';

import { X, Plus, Minus, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/lib/store';
import { cn } from '@/lib/utils';

export function CartSidebar() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, getTotalPrice, getTotalItems } = useCart();

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/40 z-40"
              onClick={closeCart}
            />

            {/* Sidebar */}
            <motion.div
              initial={{ x: 400 }}
              animate={{ x: 0 }}
              exit={{ x: 400 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed right-0 top-0 h-screen w-full max-w-md bg-white shadow-2xl z-50 flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-slate-200">
                <h2 className="text-xl font-bold text-foreground">Shopping Cart</h2>
                <button
                  onClick={closeCart}
                  className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <X size={20} className="text-foreground" />
                </button>
              </div>

              {/* Items */}
              <div className="flex-1 overflow-y-auto p-6">
                {items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center">
                    <div className="text-4xl mb-4">🛒</div>
                    <p className="text-foreground font-semibold mb-2">Your cart is empty</p>
                    <p className="text-sm text-muted-foreground">
                      Add items to get started
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <AnimatePresence mode="popLayout">
                      {items.map((item) => (
                        <motion.div
                          key={item.id}
                          layout
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                          transition={{ duration: 0.2 }}
                          className="flex gap-4 p-4 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors"
                        >
                          {/* Product Image Placeholder */}
                          <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-600 rounded-md flex-shrink-0 flex items-center justify-center">
                            <span className="text-white text-2xl">📦</span>
                          </div>

                          {/* Product Details */}
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-foreground text-sm truncate">
                              {item.name}
                            </h3>
                            <p className="text-xs text-muted-foreground mt-1">
                              Size: {item.size} • Color: {item.color}
                            </p>
                            <p className="text-sm font-bold text-foreground mt-2">
                              ${(item.price * item.quantity).toFixed(2)}
                            </p>

                            {/* Quantity Controls */}
                            <div className="flex items-center gap-2 mt-3">
                              <button
                                onClick={() =>
                                  updateQuantity(item.id, Math.max(1, item.quantity - 1))
                                }
                                className="p-1 hover:bg-white rounded transition-colors"
                              >
                                <Minus size={14} className="text-foreground" />
                              </button>
                              <span className="text-sm font-medium text-foreground w-6 text-center">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateQuantity(item.id, item.quantity + 1)
                                }
                                className="p-1 hover:bg-white rounded transition-colors"
                              >
                                <Plus size={14} className="text-foreground" />
                              </button>
                            </div>
                          </div>

                          {/* Remove Button */}
                          <button
                            onClick={() => removeItem(item.id)}
                            className="p-2 hover:bg-red-50 rounded transition-colors flex-shrink-0"
                          >
                            <Trash2 size={16} className="text-red-500" />
                          </button>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                )}
              </div>

              {/* Footer */}
              {items.length > 0 && (
                <div className="border-t border-slate-200 p-6 space-y-4">
                  {/* Subtotal */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Subtotal</span>
                    <span className="font-semibold text-foreground">
                      ${getTotalPrice().toFixed(2)}
                    </span>
                  </div>

                  {/* Shipping */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Shipping</span>
                    <span className="font-semibold text-foreground">
                      {getTotalPrice() > 100 ? (
                        <span className="text-green-600">Free</span>
                      ) : (
                        '$9.99'
                      )}
                    </span>
                  </div>

                  {/* Total */}
                  <div className="border-t border-slate-200 pt-4 flex items-center justify-between">
                    <span className="font-bold text-foreground">Total</span>
                    <span className="text-2xl font-bold text-blue-600">
                      ${(
                        getTotalPrice() +
                        (getTotalPrice() > 100 ? 0 : 9.99)
                      ).toFixed(2)}
                    </span>
                  </div>

                  {/* Checkout Button */}
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg">
                    Proceed to Checkout
                  </button>

                  {/* Continue Shopping */}
                  <button
                    onClick={closeCart}
                    className="w-full bg-slate-100 hover:bg-slate-200 text-foreground font-semibold py-3 rounded-lg transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
