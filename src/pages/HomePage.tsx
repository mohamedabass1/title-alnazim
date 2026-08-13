import React from 'react';
import { siteConfig } from '../config';
import { categories } from '../data/categories';
import { products } from '../data/products';
import { Product } from '../types';
import { CategoryCard } from '../components/CategoryCard';
import { ProductCard } from '../components/ProductCard';
import { Coffee, ArrowLeft, Sparkles, ShieldCheck, HeartHandshake, Layers, Award, ChevronLeft } from 'lucide-react';

interface HomePageProps {
  onNavigate: (tab: string, param?: string) => void;
  onSelectProduct: (product: Product) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onSelectProduct }) => {
  const featuredProducts = products.filter(p => p.featured);
  const coffeeProducts = products.filter(p => p.category === 'coffee').slice(0, 4);
  const nutsProducts = products.filter(p => p.category === 'nuts').slice(0, 4);

  return (
    <div className="space-y-16 pb-16">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-primary text-white rounded-3xl mx-4 sm:mx-6 lg:mx-8 mt-4 p-8 sm:p-12 lg:p-16 border border-accent/20 shadow-2xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(176,122,79,0.25),transparent_50%)]" />

        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 bg-accent/20 border border-accent/30 text-accent px-4 py-1.5 rounded-full text-xs font-bold backdrop-blur-sm">
            <Sparkles className="w-4 h-4" />
            <span>محمصة ومطحنة عنوان النظيم</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-tight text-white">
            نكهة تبدأ من <span className="text-accent">الاختيار</span>
          </h1>

          <p className="text-white/80 text-base sm:text-lg leading-relaxed max-w-2xl font-light">
            قهوة عربية وتركية محمصة طازجة، مكسرات نخرة، أعشاب، بهارات، وحلويات
            مختارة بعناية فائقة لتصلك بأعلى مستويات الجودة والنقاء.
          </p>

          <div className="pt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate("products")}
              className="bg-accent text-white hover:bg-accent-hover px-7 py-3.5 rounded-2xl font-bold text-base transition-all shadow-lg flex items-center gap-2"
            >
              <span>استكشف جميع المنتجات</span>
              <ArrowLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate("categories")}
              className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-7 py-3.5 rounded-2xl font-bold text-base transition-all backdrop-blur-sm"
            >
              تصفح التصنيفات
            </button>
          </div>
        </div>
      </section>

      {/* 2. STATS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-surface border border-border/80 p-6 rounded-2xl text-center space-y-1 shadow-xs">
            <span className="block text-3xl sm:text-4xl font-extrabold text-secondary">
              {products.length}+
            </span>
            <span className="text-xs sm:text-sm font-semibold text-muted">
              منتج فاخر طازج
            </span>
          </div>

          <div className="bg-surface border border-border/80 p-6 rounded-2xl text-center space-y-1 shadow-xs">
            <span className="block text-3xl sm:text-4xl font-extrabold text-secondary">
              {categories.length}
            </span>
            <span className="text-xs sm:text-sm font-semibold text-muted">
              تصنيفات متنوعة
            </span>
          </div>

          <div className="bg-surface border border-border/80 p-6 rounded-2xl text-center space-y-1 shadow-xs">
            <span className="block text-3xl sm:text-4xl font-extrabold text-secondary">
              100%
            </span>
            <span className="text-xs sm:text-sm font-semibold text-muted">
              استلام مباشر طازج
            </span>
          </div>

          <div className="bg-surface border border-border/80 p-6 rounded-2xl text-center space-y-1 shadow-xs">
            <span className="block text-3xl sm:text-4xl font-extrabold text-secondary">
              واتساب
            </span>
            <span className="text-xs sm:text-sm font-semibold text-muted">
              طلب مباشر وسريع
            </span>
          </div>

         
        </div>
      </section>

      {/* 3. CATEGORIES PREVIEW SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-accent tracking-wider block mb-1">
              التصنيفات المتاحة
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-text">
              تصفح حسب التصنيف
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("categories")}
            className="text-accent font-bold text-sm hover:underline flex items-center gap-1 shrink-0"
          >
            <span>عرض كل التصنيفات</span>
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <CategoryCard
              key={cat.id}
              category={cat}
              onSelectCategory={(id) => onNavigate("category", id)}
            />
          ))}
        </div>
      </section>

      {/* 4. FEATURED PRODUCTS SECTION */}
      {featuredProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-accent tracking-wider block mb-1">
                توصيات المحمصة
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-text">
                المنتجات المميزة
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("products")}
              className="text-accent font-bold text-sm hover:underline flex items-center gap-1 shrink-0"
            >
              <span>جميع المنتجات</span>
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onSelectProduct={onSelectProduct}
              />
            ))}
          </div>
        </section>
      )}

      {/* 5. COFFEE SPOTLIGHT SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-surface/60 border border-border/80 p-8 rounded-3xl space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-accent tracking-wider block mb-1">
                رائحة البن الأصيل
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-text">
                عالم القهوة المحمصة
              </h2>
              <p className="text-muted text-sm mt-1">
                تشكيلة بن خولاني، تركي، وبري محمصة يومياً لأفضل تجربة تذوق.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("category", "coffee")}
              className="bg-primary text-white hover:bg-primary-hover px-5 py-2.5 rounded-xl font-bold text-sm transition-colors flex items-center gap-2 self-start md:self-auto"
            >
              <span>استكشف كل القهوة</span>
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coffeeProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onSelectProduct={onSelectProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. NUTS SPOTLIGHT SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-surface/60 border border-border/80 p-8 rounded-3xl space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-accent tracking-wider block mb-1">
                قرمشة نخرة وطازجة
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-text">
                المكسرات الفاخرة
              </h2>
              <p className="text-muted text-sm mt-1">
                كاجو، فستق، لوز، وبندق محمص بعناية فائقة وبنكهات لذيذة.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("category", "nuts")}
              className="bg-primary text-white hover:bg-primary-hover px-5 py-2.5 rounded-xl font-bold text-sm transition-colors flex items-center gap-2 self-start md:self-auto"
            >
              <span>استكشف كل المكسرات</span>
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {nutsProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onSelectProduct={onSelectProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 7. ABOUT PREVIEW SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-primary text-white p-8 sm:p-12 rounded-3xl border border-accent/20 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-xl">
            <span className="text-xs font-bold text-accent bg-accent/20 px-3 py-1 rounded-full inline-block">
              عن عنوان النظيم
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight">
              نحن نؤمن أن الجودة تبدأ من حسن الاختيار
            </h2>
            <p className="text-white/80 text-sm sm:text-base leading-relaxed">
              في عنوان النظيم، نهتم بتقديم تشكيلة متنوعة من القهوة والمكسرات
              والأعشاب والبهارات والحلويات، مع التركيز على وضوح المنتج وسهولة
              وصول العميل إلى ما يناسبه واستلامه طازجاً ومجففاً من مقر المحمصة.
            </p>
            <button
              type="button"
              onClick={() => onNavigate("about")}
              className="bg-accent text-white hover:bg-accent-hover px-6 py-3 rounded-xl font-bold text-sm transition-colors inline-flex items-center gap-2 shadow-md"
            >
              <span>تعرف على قصتنا</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>

          <div className="w-full md:w-auto shrink-0 bg-white/5 border border-white/10 p-6 rounded-2xl space-y-4 backdrop-blur-sm text-center md:text-right">
            <div className="text-accent font-extrabold text-lg">
              عنوان النظيم المميز
            </div>
            <ul className="text-xs text-white/80 space-y-2">
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
                <span>تحميص يومي طازج وحفظ مثالي</span>
              </li>
              <li className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-accent shrink-0" />
                <span>أوزان واضحة وأسعار شفافة</span>
              </li>
              <li className="flex items-center gap-2">
                <HeartHandshake className="w-4 h-4 text-accent shrink-0" />
                <span>تجهيز سريع للطلب واستلام من المحل</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 8. WHY ALNAZIM SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-xs font-bold text-accent tracking-wider block">
            لماذا يختارنا العملاء
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-text">
            مزايا محمصة عنوان النظيم
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-surface border border-border/80 p-6 rounded-2xl space-y-3">
            <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center font-bold">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-text">جودة الاختيار</h3>
            <p className="text-muted text-xs leading-relaxed">
              منتجات ناعمة ومحمصة ومختارة بعناية فائقة من المصادر الأصيلة.
            </p>
          </div>

          <div className="bg-surface border border-border/80 p-6 rounded-2xl space-y-3">
            <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center font-bold">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-text">تنوع المنتجات</h3>
            <p className="text-muted text-xs leading-relaxed">
              تشكيلة واسعة من البن والمكسرات والأعشاب والبهارات والحلويات لأذواق
              متعددة.
            </p>
          </div>

          <div className="bg-surface border border-border/80 p-6 rounded-2xl space-y-3">
            <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center font-bold">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-text">معلومات واضحة</h3>
            <p className="text-muted text-xs leading-relaxed">
              اسم المنتج والوزن بالجرامات والسعر والوصف بدون أي غموض.
            </p>
          </div>

          <div className="bg-surface border border-border/80 p-6 rounded-2xl space-y-3">
            <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center font-bold">
              <Coffee className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-text">سهولة الطلب</h3>
            <p className="text-muted text-xs leading-relaxed">
              إضافة المنتجات للسلة وإرسال الطلب تلقائياً إلى الواتساب للاستلام.
            </p>
          </div>
        </div>
      </section>

      {/* 9. CTA SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-surface border border-border p-8 sm:p-12 rounded-3xl text-center space-y-6 shadow-sm">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-text">
            اكتشف تشكيلة عنوان النظيم الآن
          </h2>
          <p className="text-muted text-sm sm:text-base max-w-xl mx-auto">
            تصفح الكتالوج الكامل واختر قهوتك ومكسراتك المفضلين وراسلنا فوراً
            لتجهيز الطلب.
          </p>
          <button
            type="button"
            onClick={() => onNavigate("products")}
            className="bg-accent text-white hover:bg-accent-hover px-8 py-4 rounded-2xl font-bold text-base transition-all shadow-lg inline-flex items-center gap-2"
          >
            <span>تصفح جميع المنتجات</span>
            <ArrowLeft className="w-5 h-5" />
          </button>
        </div>
      </section>
    </div>
  );
};
