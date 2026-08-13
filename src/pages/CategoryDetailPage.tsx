import React from 'react';
import { categories } from '../data/categories';
import { products } from '../data/products';
import { Product } from '../types';
import { ProductCard } from '../components/ProductCard';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ArrowLeft, Layers } from 'lucide-react';

interface CategoryDetailPageProps {
  categoryId: string;
  onSelectProduct: (product: Product) => void;
  onNavigateHome: () => void;
  onNavigateCategories: () => void;
}

export const CategoryDetailPage: React.FC<CategoryDetailPageProps> = ({
  categoryId,
  onSelectProduct,
  onNavigateHome,
  onNavigateCategories
}) => {
  const category = categories.find(c => c.id === categoryId);

  if (!category) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-2xl font-bold text-text">التصنيف غير موجود</h2>
        <p className="text-muted text-sm">عذراً، لم نتمكن من العثور على التصنيف المطلوب.</p>
        <button
          type="button"
          onClick={onNavigateCategories}
          className="bg-primary text-white px-6 py-2.5 rounded-xl font-bold text-sm"
        >
          العودة للتصنيفات
        </button>
      </div>
    );
  }

  const categoryProducts = products.filter(p => p.category === category.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
      {/* Breadcrumbs */}
      <Breadcrumbs
        items={[
          { label: 'الرئيسية', onClick: onNavigateHome },
          { label: 'التصنيفات', onClick: onNavigateCategories },
          { label: category.name, active: true }
        ]}
      />

      {/* Category Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-primary text-white p-8 sm:p-12 border border-accent/20">
        <div className="absolute inset-0">
          <img
            src={category.image}
            alt={category.name}
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-2xl space-y-3">
          <span className="inline-block bg-accent/20 text-accent font-bold px-3 py-1 rounded-full text-xs">
            {categoryProducts.length} {categoryProducts.length === 1 ? 'منتج' : 'منتجات'}
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-white">
            {category.name}
          </h1>
          <p className="text-white/80 text-sm sm:text-base leading-relaxed">
            {category.description}
          </p>
        </div>
      </div>

      {/* Products Grid */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-text">منتجات قسم {category.name}</h2>
        
        {categoryProducts.length === 0 ? (
          <div className="bg-surface border border-border p-8 rounded-2xl text-center space-y-3">
            <Layers className="w-8 h-8 text-muted mx-auto" />
            <p className="text-muted text-sm">لا توجد منتجات متوفرة حالياً في هذا التصنيف.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {categoryProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelectProduct={onSelectProduct}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
