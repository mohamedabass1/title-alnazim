import React from 'react';
import { categories } from '../data/categories';
import { CategoryCard } from '../components/CategoryCard';
import { Breadcrumbs } from '../components/Breadcrumbs';

interface CategoriesPageProps {
  onSelectCategory: (categoryId: string) => void;
  onNavigateHome: () => void;
}

export const CategoriesPage: React.FC<CategoriesPageProps> = ({
  onSelectCategory,
  onNavigateHome
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
      {/* Header */}
      <div>
        <Breadcrumbs
          items={[
            { label: 'الرئيسية', onClick: onNavigateHome },
            { label: 'التصنيفات الفاخرة', active: true }
          ]}
        />
        <div className="mt-2 space-y-1">
          <h1 className="text-3xl font-black text-text">التصنيفات الفاخرة</h1>
          <p className="text-muted text-sm">
            اختر التصنيف المفضل لتصفح المنتجات المحمصة والمجففة حسب نوعها.
          </p>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat) => (
          <CategoryCard
            key={cat.id}
            category={cat}
            onSelectCategory={onSelectCategory}
          />
        ))}
      </div>
    </div>
  );
};
