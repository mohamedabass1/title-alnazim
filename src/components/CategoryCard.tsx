import React from 'react';
import { Category } from '../types';
import { products } from '../data/products';
import { ChevronLeft } from 'lucide-react';

interface CategoryCardProps {
  category: Category;
  onSelectCategory: (categoryId: string) => void;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category, onSelectCategory }) => {
  // Dynamic product count from central dataset
  const count = products.filter(p => p.category === category.id).length;

  return (
    <div
      onClick={() => onSelectCategory(category.id)}
      className="group relative bg-surface border border-border/80 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer flex flex-col h-full"
    >
      <div className="relative aspect-16/9 w-full overflow-hidden bg-background">
        <img
          src={category.image}
          alt={`تصنيف ${category.name} - محمصة عنوان النظيم`}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        <div className="absolute bottom-3 right-3 text-white">
          <span className="inline-block bg-accent/90 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full backdrop-blur-sm">
            {count} {count === 1 ? 'منتج' : count === 2 ? 'منتجان' : 'منتجات'}
          </span>
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between gap-2">
        <div>
          <h3 className="font-bold text-lg text-text group-hover:text-accent transition-colors">
            {category.name}
          </h3>
          <p className="text-muted text-xs line-clamp-2 mt-1 leading-relaxed">
            {category.description}
          </p>
        </div>

        <div className="pt-2 flex items-center gap-1 text-accent font-medium text-xs group-hover:gap-2 transition-all">
          <span>استكشف المنتجات</span>
          <ChevronLeft className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
};
