import React from 'react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatters';
import { QuantitySelector } from '../components/QuantitySelector';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ShoppingBag, Trash2, ArrowLeft, ChevronLeft, MapPin, ShieldCheck } from 'lucide-react';

interface CartPageProps {
  onNavigateHome: () => void;
  onNavigateProducts: () => void;
  onNavigateCheckout: () => void;
}

export const CartPage: React.FC<CartPageProps> = ({
  onNavigateHome,
  onNavigateProducts,
  onNavigateCheckout
}) => {
  const { cart, removeFromCart, updateQuantity, totalPrice, totalItems, clearCart } = useCart();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
      {/* Header */}
      <div>
        <Breadcrumbs
          items={[
            { label: 'الرئيسية', onClick: onNavigateHome },
            { label: 'سلة المشتريات', active: true }
          ]}
        />
        <div className="mt-2 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-text">سلة المشتريات</h1>
            <p className="text-muted text-sm mt-0.5">
              مراجعة المنتجات والأوزان والكميات المختارة قبل تأكيد الطلب.
            </p>
          </div>
          {cart.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-red-500 hover:text-red-600 font-bold text-xs flex items-center gap-1 bg-red-500/10 px-3 py-1.5 rounded-xl transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>تفريغ السلة</span>
            </button>
          )}
        </div>
      </div>

      {cart.length === 0 ? (
        <div className="bg-surface border border-border/80 rounded-3xl p-12 text-center space-y-4 max-w-lg mx-auto shadow-xs">
          <div className="w-16 h-16 rounded-full bg-accent/10 text-accent mx-auto flex items-center justify-center">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h2 className="font-extrabold text-xl text-text">سلتك فارغة حالياً</h2>
          <p className="text-muted text-sm">
            لم تقم بإضافة أي منتجات إلى سلة المشتريات. يمكنك استكشاف منتجاتنا والبدء بالتسوق.
          </p>
          <button
            type="button"
            onClick={onNavigateProducts}
            className="bg-primary text-white hover:bg-primary-hover px-6 py-3 rounded-xl font-bold text-sm transition-colors inline-flex items-center gap-2"
          >
            <span>استكشف المنتجات</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => {
              const itemTotal = item.selectedWeight.price * item.quantity;
              return (
                <div
                  key={`${item.productId}_${item.variantId}`}
                  className="bg-surface border border-border/80 p-4 sm:p-5 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-20 h-20 object-cover rounded-xl shrink-0 bg-background border border-border/50"
                    />
                    <div className="space-y-1">
                      <h3 className="font-bold text-base text-text">
                        {item.product.name}
                      </h3>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-accent bg-accent/10 px-2.5 py-0.5 rounded-md">
                          الوزن: {item.selectedWeight.label}
                        </span>
                        <span className="text-xs text-muted">
                          (سعر الوحدة: {formatPrice(item.selectedWeight.price)})
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between w-full sm:w-auto sm:justify-end gap-6 pt-3 sm:pt-0 border-t sm:border-t-0 border-border/60">
                    <QuantitySelector
                      quantity={item.quantity}
                      size="md"
                      onIncrease={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)}
                      onDecrease={() => updateQuantity(item.productId, item.variantId, item.quantity - 1)}
                    />

                    <div className="text-left">
                      <span className="text-[10px] text-muted block">الإجمالي:</span>
                      <span className="font-black text-lg text-secondary">
                        {formatPrice(itemTotal)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.productId, item.variantId)}
                      className="p-2 text-muted hover:text-red-500 rounded-lg transition-colors"
                      title="حذف المنتج"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              );
            })}

            <div className="pt-2">
              <button
                type="button"
                onClick={onNavigateProducts}
                className="text-accent hover:underline text-sm font-bold inline-flex items-center gap-1"
              >
                <span>← إضافة المزيد من المنتجات</span>
              </button>
            </div>
          </div>

          {/* Cart Summary Card */}
          <div className="bg-surface border border-border p-6 rounded-3xl space-y-6 shadow-sm sticky top-28">
            <h3 className="font-black text-xl text-text pb-3 border-b border-border/80">
              ملخص الطلب
            </h3>

            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between text-muted">
                <span>عدد المنتجات:</span>
                <span className="font-bold text-text">{totalItems} قطعة</span>
              </div>

              <div className="flex items-center justify-between text-muted">
                <span>طريقة الشحن / التوصيل:</span>
                <span className="font-bold text-accent">غير متاحة</span>
              </div>

              <div className="flex items-center justify-between text-muted">
                <span>طريقة الاستلام:</span>
                <span className="font-bold text-text">من محل عنوان النظيم</span>
              </div>

              <div className="pt-3 border-t border-border flex items-center justify-between">
                <span className="font-bold text-base text-text">المجموع النهائي:</span>
                <span className="font-black text-2xl text-secondary">
                  {formatPrice(totalPrice)}
                </span>
              </div>
            </div>

            <div className="bg-accent/5 p-3 rounded-xl border border-accent/20 text-xs text-muted space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-accent">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>الاستلام المباشر من المحل</span>
              </div>
              <p>يتم تجهيز الطلب فور تأكيده عبر الواتساب واستلامه مباشرة من الفرع.</p>
            </div>

            <button
              type="button"
              onClick={onNavigateCheckout}
              className="w-full bg-accent text-white hover:bg-accent-hover py-4 px-6 rounded-2xl font-bold text-base transition-colors shadow-lg flex items-center justify-center gap-2"
            >
              <span>متابعة وإتمام الطلب</span>
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
