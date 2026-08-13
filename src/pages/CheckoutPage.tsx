import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { siteConfig } from '../config';
import { formatPrice } from '../utils/formatters';
import { buildWhatsAppMessage, openWhatsApp } from '../utils/whatsapp';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { MessageSquare, MapPin, CheckCircle, AlertCircle, ShoppingBag } from 'lucide-react';

interface CheckoutPageProps {
  onNavigateHome: () => void;
  onNavigateCart: () => void;
  onNavigateProducts: () => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  onNavigateHome,
  onNavigateCart,
  onNavigateProducts
}) => {
  const { cart, totalPrice, clearCart } = useCart();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');

  const [nameError, setNameError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [orderSent, setOrderSent] = useState(false);

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();

    let hasError = false;
    setNameError('');
    setPhoneError('');

    if (!name.trim()) {
      setNameError('يرجى إدخال الاسم كاملاً.');
      hasError = true;
    }

    if (!phone.trim()) {
      setPhoneError('يرجى إدخال رقم الهاتف للتواصل.');
      hasError = true;
    } else if (phone.trim().length < 8) {
      setPhoneError('يرجى إدخال رقم هاتف صحيح.');
      hasError = true;
    }

    if (cart.length === 0) {
      return;
    }

    if (hasError) return;

    // Build WhatsApp message
    const customer = { name: name.trim(), phone: phone.trim(), notes: notes.trim() };
    const msg = buildWhatsAppMessage(cart, customer);

    // Open WhatsApp
    openWhatsApp(msg);

    // Clear cart & set success state
    setOrderSent(true);
    clearCart();
  };

  if (cart.length === 0 && !orderSent) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center space-y-4 max-w-lg">
        <div className="w-16 h-16 rounded-full bg-accent/10 text-accent mx-auto flex items-center justify-center">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h2 className="font-extrabold text-2xl text-text">سلتك فارغة</h2>
        <p className="text-muted text-sm">
          يرجى إضافة منتجات إلى السلة أولاً قبل الانتقال لإتمام الطلب.
        </p>
        <button
          type="button"
          onClick={onNavigateProducts}
          className="bg-primary text-white hover:bg-primary-hover px-6 py-2.5 rounded-xl font-bold text-sm transition-colors"
        >
          استكشف المنتجات
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
      {/* Header */}
      <div>
        <Breadcrumbs
          items={[
            { label: 'الرئيسية', onClick: onNavigateHome },
            { label: 'السلة', onClick: onNavigateCart },
            { label: 'إتمام الطلب', active: true }
          ]}
        />
        <div className="mt-2 space-y-1">
          <h1 className="text-3xl font-black text-text">تجهيز وإتمام الطلب</h1>
          <p className="text-muted text-sm">
            أدخل بيانات التواصل لتجهيز الرسالة وإرسالها مباشرة إلى واتساب المحمصة.
          </p>
        </div>
      </div>

      {orderSent ? (
        <div className="bg-surface border border-emerald-500/30 p-8 sm:p-12 rounded-3xl text-center space-y-4 max-w-xl mx-auto shadow-sm">
          <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center">
            <CheckCircle className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-black text-text">تم تحويل طلبك بنجاح إلى الواتساب!</h2>
          <p className="text-muted text-sm leading-relaxed">
            تمت فتح المحادثة المباشرة مع محمصة عنوان النظيم برسالة طلبك المجهزة. يمكنك متابعة تأكيد واستلام الطلب عبر الواتساب.
          </p>
          <div className="pt-4">
            <button
              type="button"
              onClick={onNavigateProducts}
              className="bg-primary text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-primary-hover transition-colors"
            >
              العودة لتصفح المنتجات
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Form Controls */}
          <div className="lg:col-span-2 bg-surface border border-border p-6 sm:p-8 rounded-3xl space-y-6 shadow-xs">
            <div className="flex items-center gap-2 pb-4 border-b border-border">
              <MessageSquare className="w-5 h-5 text-accent" />
              <h2 className="font-extrabold text-xl text-text">بيانات التواصل والاستلام</h2>
            </div>

            <form onSubmit={handleSubmitOrder} className="space-y-5">
              {/* Name input */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-text">
                  الاسم الكامل <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="أدخل اسمك كاملاً..."
                  className={`w-full bg-background border rounded-xl px-4 py-3 text-sm text-text focus:outline-none transition-colors ${
                    nameError ? 'border-red-500' : 'border-border focus:border-accent'
                  }`}
                />
                {nameError && (
                  <p className="text-red-500 text-xs flex items-center gap-1 font-medium">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{nameError}</span>
                  </p>
                )}
              </div>

              {/* Phone input */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-text">
                  رقم الهاتف للتواصل <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="مثال: 0500000000"
                  dir="ltr"
                  className={`w-full bg-background border rounded-xl px-4 py-3 text-sm text-text text-right focus:outline-none transition-colors ${
                    phoneError ? 'border-red-500' : 'border-border focus:border-accent'
                  }`}
                />
                {phoneError && (
                  <p className="text-red-500 text-xs flex items-center gap-1 font-medium">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{phoneError}</span>
                  </p>
                )}
              </div>

              {/* Notes input */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-text">
                  ملاحظات إضافية على الطلب (اختياري)
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  placeholder="مثال: أرغب بزيادة تحميص القهوة التركية، أو الاستلام مساءً..."
                  className="w-full bg-background border border-border focus:border-accent rounded-xl p-4 text-sm text-text focus:outline-none transition-colors resize-none"
                />
              </div>

              {/* Pickup Only Banner */}
              <div className="bg-accent/10 border border-accent/20 p-4 rounded-2xl flex items-start gap-3 text-xs text-text">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <span className="font-extrabold text-accent block">طريقة الاستلام الرسمية:</span>
                  <p className="text-muted leading-relaxed">
                    الاستلام المباشر من محل <strong className="text-text">{siteConfig.brandName}</strong> (حي النظيم). لا يوجد رسوم توصيل أو خيارات شحن في هذه المرحلة.
                  </p>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 px-6 rounded-2xl font-bold text-base transition-colors shadow-lg flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-5 h-5" />
                <span>تأكيد الطلب والإرسال عبر WhatsApp</span>
              </button>
            </form>
          </div>

          {/* Order Summary Sidebar */}
          <div className="bg-surface border border-border p-6 rounded-3xl space-y-4 shadow-xs sticky top-28">
            <h3 className="font-extrabold text-lg text-text pb-3 border-b border-border">
              المنتجات المحددة ({cart.length})
            </h3>

            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div
                  key={`${item.productId}_${item.variantId}`}
                  className="flex items-center justify-between text-xs pb-2 border-b border-border/40"
                >
                  <div>
                    <span className="font-bold text-text block">{item.product.name}</span>
                    <span className="text-accent font-medium">{item.selectedWeight.label} × {item.quantity}</span>
                  </div>
                  <span className="font-extrabold text-secondary">
                    {formatPrice(item.selectedWeight.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-border flex items-center justify-between font-black text-lg text-text">
              <span>الإجمالي الكلي:</span>
              <span className="text-secondary text-xl">{formatPrice(totalPrice)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
