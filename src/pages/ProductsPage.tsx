import React, { useState, useMemo } from 'react';
import { products } from '../data/products';
import { categories } from '../data/categories';
import { Product } from '../types';
import { matchesArabicSearch } from '../utils/arabicText';
import { getStartingPrice } from '../utils/formatters';
import { ProductCard } from '../components/ProductCard';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Search, SlidersHorizontal, ArrowUpDown, X, RotateCcw } from 'lucide-react';

interface ProductsPageProps {
  initialCategory?: string;
  onSelectProduct: (product: Product) => void;
  onNavigateHome: () => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({
  initialCategory = 'all',
  onSelectProduct,
  onNavigateHome
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [sortBy, setSortBy] = useState<string>('default');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Filter and Sort Logic
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // 1. Category Filter
      if (selectedCategory !== 'all' && p.category !== selectedCategory) {
        return false;
      }

      // 2. Search Query Matching (Name, Category, Description, Keywords)
      if (searchQuery.trim() !== '') {
        const catObj = categories.find(c => c.id === p.category);
        const nameMatch = matchesArabicSearch(p.name, searchQuery);
        const descMatch = matchesArabicSearch(p.description, searchQuery);
        const catMatch = catObj ? matchesArabicSearch(catObj.name, searchQuery) : false;
        const tagMatch = p.keywords.some(k => matchesArabicSearch(k, searchQuery));

        if (!nameMatch && !descMatch && !catMatch && !tagMatch) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'name-asc') {
        return a.name.localeCompare(b.name, 'ar');
      }
      if (sortBy === 'name-desc') {
        return b.name.localeCompare(a.name, 'ar');
      }
      if (sortBy === 'price-asc') {
        return getStartingPrice(a) - getStartingPrice(b);
      }
      if (sortBy === 'price-desc') {
        return getStartingPrice(b) - getStartingPrice(a);
      }
      return 0; // default
    });
  }, [searchQuery, selectedCategory, sortBy]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSortBy('default');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
      {/* Breadcrumbs & Header */}
      <div>
        <Breadcrumbs
          items={[
            { label: 'الرئيسية', onClick: onNavigateHome },
            { label: 'جميع المنتجات', active: true }
          ]}
        />
        <div className="mt-2 space-y-1">
          <h1 className="text-3xl font-black text-text">منتجاتنا الفاخرة</h1>
          <p className="text-muted text-sm">
            اكتشف تشكيلتنا المتنوعة من القهوة، المكسرات، الأعشاب، والحلويات المختارة بعناية.
          </p>
        </div>
      </div>

      {/* Search and Filters Bar */}
      <div className="bg-surface border border-border/80 p-4 rounded-2xl space-y-4 shadow-xs">
        <div className="flex flex-col md:flex-row items-center gap-3">
          {/* Search Field */}
          <div className="relative flex-1 w-full">
            <Search className="w-5 h-5 text-accent absolute right-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث باسم المنتج، خولاني، لوز، أو هيل..."
              className="w-full bg-background border border-border/80 rounded-xl pr-11 pl-10 py-3 text-sm text-text placeholder-muted focus:outline-none focus:border-accent transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted hover:text-text p-1"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-2 w-full md:w-auto">
            <div className="relative w-full md:w-56">
              <ArrowUpDown className="w-4 h-4 text-accent absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full bg-background border border-border/80 rounded-xl pr-4 pl-10 py-3 text-sm text-text focus:outline-none focus:border-accent appearance-none cursor-pointer"
              >
                <option value="default">الترتيب الافتراضي</option>
                <option value="name-asc">الاسم: أ ← ي</option>
                <option value="name-desc">الاسم: ي ← أ</option>
                <option value="price-asc">السعر: الأقل أولاً</option>
                <option value="price-desc">السعر: الأعلى أولاً</option>
              </select>
            </div>

            {/* Mobile Filter Drawer Button */}
            <button
              type="button"
              onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
              className="md:hidden bg-background border border-border/80 text-text p-3 rounded-xl flex items-center gap-2 font-medium text-sm shrink-0"
            >
              <SlidersHorizontal className="w-4 h-4 text-accent" />
              <span>التصفية</span>
            </button>
          </div>
        </div>

        {/* Desktop Category Filter Pills */}
        <div className="hidden md:flex items-center gap-2 overflow-x-auto pb-1 pt-2 scrollbar-none">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
              selectedCategory === 'all'
                ? 'bg-primary text-white border-primary shadow-sm'
                : 'bg-background text-muted border-border hover:border-accent hover:text-text'
            }`}
          >
            الكل ({products.length})
          </button>

          {categories.map((cat) => {
            const count = products.filter((p) => p.category === cat.id).length;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                  isSelected
                    ? 'bg-primary text-white border-primary shadow-sm'
                    : 'bg-background text-muted border-border hover:border-accent hover:text-text'
                }`}
              >
                {cat.name} ({count})
              </button>
            );
          })}
        </div>

        {/* Mobile Category Drawer Content */}
        {mobileFilterOpen && (
          <div className="md:hidden pt-3 border-t border-border/60 space-y-3">
            <span className="text-xs font-bold text-text block">اختر التصنيف:</span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => { setSelectedCategory('all'); setMobileFilterOpen(false); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                  selectedCategory === 'all' ? 'bg-primary text-white' : 'bg-background text-text border-border'
                }`}
              >
                الكل ({products.length})
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => { setSelectedCategory(cat.id); setMobileFilterOpen(false); }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                    selectedCategory === cat.id ? 'bg-primary text-white' : 'bg-background text-text border-border'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Results Count & Reset Controls */}
      <div className="flex items-center justify-between text-xs text-muted">
        <span>
          عرض <strong className="text-text font-bold">{filteredProducts.length}</strong> من أصل{' '}
          <strong className="text-text font-bold">{products.length}</strong> منتجاً
        </span>

        {(searchQuery || selectedCategory !== 'all' || sortBy !== 'default') && (
          <button
            type="button"
            onClick={handleResetFilters}
            className="text-accent hover:underline flex items-center gap-1 font-bold"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>إعادة ضبط الفلاتر</span>
          </button>
        )}
      </div>

      {/* Product Grid / Empty State */}
      {filteredProducts.length === 0 ? (
        <div className="bg-surface border border-border/80 rounded-3xl p-12 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-accent/10 text-accent mx-auto flex items-center justify-center">
            <Search className="w-8 h-8" />
          </div>
          <h3 className="font-extrabold text-lg text-text">لم نجد منتجات مطابقة لبحثك</h3>
          <p className="text-muted text-sm max-w-md mx-auto">
            تأكد من كتابة اسم المنتج بشكل صحيح أو جرب البحث بكلمات عامة مثل (قهوة، لوز، بهارات).
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="bg-primary text-white hover:bg-primary-hover px-6 py-2.5 rounded-xl text-sm font-bold transition-colors inline-flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>إزالة الفلاتر والبحث</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectProduct={onSelectProduct}
            />
          ))}
        </div>
      )}
    </div>
  );
};
