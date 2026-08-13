import React from 'react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatters';
import { QuantitySelector } from './QuantitySelector';
import { X, ShoppingBag, ArrowRight, Trash2, ChevronLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CartDrawerProps {
  onNavigateToCart: () => void;
  onNavigateToCheckout: () => void;
  onNavigateToProducts: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  onNavigateToCart,
  onNavigateToCheckout,
  onNavigateToProducts
}) => {
  const { cart, isCartOpen, closeCart, removeFromCart, updateQuantity, totalPrice, totalItems, clearCart } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />

          {/* Drawer Content */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-full max-w-md bg-surface h-full shadow-2xl flex flex-col z-10 border-r border-border"
          >
            {/* Header */}
            <div className="p-4 border-b border-border flex items-center justify-between bg-background/50">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-accent" />
                <h2 className="font-bold text-lg text-text">سلة المشتريات</h2>
                <span className="bg-accent/10 text-accent text-xs font-bold px-2.5 py-0.5 rounded-full">
                  {totalItems}
                </span>
              </div>
              <button
                type="button"
                onClick={closeCart}
                className="p-2 text-muted hover:text-text rounded-lg hover:bg-background transition-colors"
                aria-label="إغلاق السلة"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-accent/10 text-accent flex items-center justify-center">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <h3 className="font-bold text-lg text-text">سلتك فارغة حالياً</h3>
                  <p className="text-muted text-sm max-w-xs">
                    لم تقم بإضافة أي منتجات إلى سلة التسوق بعد. استكشف منتجاتنا الفاخرة واختر ما يعجبك.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      closeCart();
                      onNavigateToProducts();
                    }}
                    className="bg-primary text-white py-2.5 px-6 rounded-xl text-sm font-semibold hover:bg-primary-hover transition-colors shadow-md"
                  >
                    استكشف المنتجات
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between text-xs text-muted pb-2 border-b border-border/50">
                    <span>المنتجات المختارة ({cart.length})</span>
                    <button
                      type="button"
                      onClick={clearCart}
                      className="text-red-500 hover:text-red-600 font-medium"
                    >
                      مفرغ السلة
                    </button>
                  </div>

                  {cart.map((item) => (
                    <div
                      key={`${item.productId}_${item.variantId}`}
                      className="flex gap-3 bg-background/60 p-3 rounded-xl border border-border/60 relative group"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-16 h-16 object-cover rounded-lg shrink-0 bg-surface"
                      />

                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-1">
                            <h4 className="font-bold text-sm text-text line-clamp-1">
                              {item.product.name}
                            </h4>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.productId, item.variantId)}
                              className="text-muted hover:text-red-500 p-1 transition-colors"
                              title="حذف المنتج"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <span className="text-xs text-accent font-medium bg-accent/10 px-2 py-0.5 rounded-md inline-block mt-1">
                            الوزن: {item.selectedWeight.label}
                          </span>
                        </div>

                        <div className="flex items-center justify-between mt-2 pt-2 border-t border-border/40">
                          <QuantitySelector
                            quantity={item.quantity}
                            size="sm"
                            onIncrease={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)}
                            onDecrease={() => updateQuantity(item.productId, item.variantId, item.quantity - 1)}
                          />
                          <span className="font-extrabold text-sm text-secondary">
                            {formatPrice(item.selectedWeight.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-4 border-t border-border bg-background/80 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted">المجموع الكلي:</span>
                  <span className="font-extrabold text-xl text-secondary">
                    {formatPrice(totalPrice)}
                  </span>
                </div>

                <div className="text-[11px] text-muted text-center bg-accent/5 py-1.5 px-3 rounded-lg border border-accent/20">
                  طريقة الاستلام: الاستلام من محل عنوان النظيم
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      closeCart();
                      onNavigateToCart();
                    }}
                    className="border border-border text-text hover:bg-background py-3 px-4 rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-1"
                  >
                    <span>عرض السلة</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      closeCart();
                      onNavigateToCheckout();
                    }}
                    className="bg-accent text-white hover:bg-accent-hover py-3 px-4 rounded-xl text-sm font-bold transition-colors shadow-md flex items-center justify-center gap-1.5"
                  >
                    <span>إتمام الطلب</span>
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
