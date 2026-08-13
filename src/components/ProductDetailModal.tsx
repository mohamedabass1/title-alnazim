import React, { useState, useEffect } from 'react';
import { Product, WeightVariant } from '../types';
import { products } from '../data/products';
import { categories } from '../data/categories';
import { formatPrice } from '../utils/formatters';
import { useCart } from '../context/CartContext';
import { buildQuickWhatsAppMessage, openWhatsApp } from '../utils/whatsapp';
import { QuantitySelector } from './QuantitySelector';
import { Breadcrumbs } from './Breadcrumbs';
import { ProductCard } from './ProductCard';
import { X, ShoppingBag, MessageSquare, MapPin, Check, Sparkles, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onNavigateHome: () => void;
  onNavigateProducts: () => void;
  onNavigateCategory: (categoryId: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onSelectProduct,
  onNavigateHome,
  onNavigateProducts,
  onNavigateCategory
}) => {
  if (!product) return null;

  const { addToCart } = useCart();
  const [selectedWeight, setSelectedWeight] = useState<WeightVariant>(
    product.weights[0] || { id: 'default', label: 'افتراضي', grams: 250, price: 0 }
  );
  const [quantity, setQuantity] = useState(1);

  // Reset variant & quantity when product changes
  useEffect(() => {
    if (product && product.weights.length > 0) {
      setSelectedWeight(product.weights[0]);
      setQuantity(1);
    }
  }, [product]);

  const categoryObj = categories.find(c => c.id === product.category);

  // Related products from same category, excluding current product
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const handleAddToCart = () => {
    addToCart(product, selectedWeight, quantity);
  };

  const handleQuickWhatsApp = () => {
    const msg = buildQuickWhatsAppMessage(product, selectedWeight, quantity);
    openWhatsApp(msg);
  };

  const currentTotalPrice = selectedWeight.price * quantity;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/70 backdrop-blur-xs"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="relative w-full max-w-4xl bg-surface border border-border rounded-3xl shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col my-auto"
        >
          {/* Top Bar with Close Button */}
          <div className="p-4 border-b border-border/80 flex items-center justify-between bg-background/50">
            <Breadcrumbs
              items={[
                { label: 'الرئيسية', onClick: () => { onClose(); onNavigateHome(); } },
                { label: 'المنتجات', onClick: () => { onClose(); onNavigateProducts(); } },
                { label: categoryObj?.name || 'التصنيف', onClick: () => { onClose(); onNavigateCategory(product.category); } },
                { label: product.name, active: true }
              ]}
            />
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-muted hover:text-text rounded-xl hover:bg-background transition-colors shrink-0"
              aria-label="إغلاق النافذة"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Main Scrollable Content */}
          <div className="overflow-y-auto p-6 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              {/* Product Image */}
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden border border-border/80 bg-background shadow-inner">
                <img
                  src={product.image}
                  alt={`${product.name} من عنوان النظيم`}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80';
                  }}
                />
                {product.featured && (
                  <div className="absolute top-4 right-4 bg-accent text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-md">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>منتج مميز</span>
                  </div>
                )}
                {product.origin && (
                  <div className="absolute bottom-4 left-4 bg-black/60 text-white backdrop-blur-md px-3 py-1 rounded-xl text-xs font-medium">
                    المنشأ: {product.origin}
                  </div>
                )}
              </div>

              {/* Product Details & Purchase Controls */}
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-bold text-accent bg-accent/10 px-3 py-1 rounded-full inline-block mb-2">
                    {categoryObj?.name}
                  </span>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-text">
                    {product.name}
                  </h1>
                  <p className="text-muted text-sm mt-3 leading-relaxed">
                    {product.description}
                  </p>
                </div>

                {/* Weight Selection Section */}
                <div className="space-y-2 pt-2 border-t border-border/60">
                  <label className="text-sm font-bold text-text block">
                    اختر الوزن المطلوب:
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.weights.map((variant) => {
                      const isSelected = selectedWeight.id === variant.id;
                      return (
                        <button
                          key={variant.id}
                          type="button"
                          onClick={() => setSelectedWeight(variant)}
                          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm transition-all border ${
                            isSelected
                              ? 'bg-primary text-white border-primary shadow-sm'
                              : 'bg-background text-text border-border hover:border-accent'
                          }`}
                        >
                          {isSelected && <Check className="w-4 h-4 text-accent" />}
                          <span>{variant.label}</span>
                          <span className={`text-xs ${isSelected ? 'text-accent' : 'text-muted'}`}>
                            ({formatPrice(variant.price)})
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Quantity & Total Price */}
                <div className="space-y-3 pt-4 border-t border-border/60">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-text">الكمية:</span>
                    <QuantitySelector
                      quantity={quantity}
                      onIncrease={() => setQuantity(q => q + 1)}
                      onDecrease={() => setQuantity(q => q - 1)}
                      size="md"
                    />
                  </div>

                  <div className="flex items-center justify-between bg-background p-4 rounded-2xl border border-border/80">
                    <span className="text-sm text-muted font-medium">السعر الإجمالي:</span>
                    <span className="text-2xl font-black text-secondary">
                      {formatPrice(currentTotalPrice)}
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-2 pt-2">
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="w-full bg-accent text-white hover:bg-accent-hover py-3.5 px-6 rounded-2xl font-bold text-base transition-colors shadow-lg flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-5 h-5" />
                    <span>إضافة إلى السلة</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleQuickWhatsApp}
                    className="w-full border-2 border-emerald-600 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-600 hover:text-white py-3 px-6 rounded-2xl font-bold text-sm transition-all flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>طلب سريع مباشر عبر الواتساب</span>
                  </button>
                </div>

                {/* Pickup Guarantee Notice */}
                <div className="flex items-center gap-2 text-xs text-muted bg-accent/5 p-3 rounded-xl border border-accent/15">
                  <MapPin className="w-4 h-4 text-accent shrink-0" />
                  <span>طريقة الاستلام: الاستلام المباشر من محل عنوان النظيم (حي النظيم).</span>
                </div>
              </div>
            </div>

            {/* Related Products Section */}
            {relatedProducts.length > 0 && (
              <div className="pt-8 border-t border-border space-y-4">
                <h3 className="font-extrabold text-xl text-text">قد يعجبك أيضاً</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {relatedProducts.map(rel => (
                    <ProductCard
                      key={rel.id}
                      product={rel}
                      onSelectProduct={(p) => {
                        onSelectProduct(p);
                      }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
