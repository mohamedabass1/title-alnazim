import React from 'react';
import { Product } from '../types';
import { categories } from '../data/categories';
import { formatPrice, getStartingPrice } from '../utils/formatters';
import { useCart } from '../context/CartContext';
import { Eye, ShoppingBag, Sparkles } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onSelectProduct }) => {
  const { addToCart } = useCart();
  const categoryObj = categories.find(c => c.id === product.category);
  const startingPrice = getStartingPrice(product);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (product.weights.length > 0) {
      // Add default smallest weight variant
      addToCart(product, product.weights[0], 1);
    }
  };

  return (
    <article 
      onClick={() => onSelectProduct(product)}
      className="group relative bg-surface border border-border/80 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col cursor-pointer"
    >
      {/* Image Container */}
      <div className="relative aspect-4/3 w-full overflow-hidden bg-background">
        <img
          src={product.image}
          alt={`${product.name} من محمصة عنوان النظيم`}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            // Fallback placeholder image
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80';
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-4">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectProduct(product);
            }}
            className="w-full bg-surface/90 backdrop-blur-md text-text py-2 px-4 rounded-xl font-medium text-sm flex items-center justify-center gap-2 hover:bg-surface transition-colors shadow-lg"
          >
            <Eye className="w-4 h-4 text-accent" />
            <span>عرض المنتج والتفاصيل</span>
          </button>
        </div>

        {/* Featured Badge */}
        {product.featured && (
          <div className="absolute top-3 right-3 bg-accent text-white px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-md">
            <Sparkles className="w-3 h-3" />
            <span>مميز</span>
          </div>
        )}

        {/* Category Label */}
        {categoryObj && (
          <div className="absolute top-3 left-3 bg-surface/90 backdrop-blur-md text-muted px-2.5 py-1 rounded-full text-xs font-medium border border-border/50">
            {categoryObj.name}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          <h3 className="font-bold text-lg text-text group-hover:text-accent transition-colors line-clamp-1">
            {product.name}
          </h3>
          <p className="text-muted text-xs line-clamp-2 mt-1 leading-relaxed">
            {product.description}
          </p>
        </div>

        <div className="pt-3 border-t border-border/60 flex items-center justify-between gap-2 mt-auto">
          <div>
            <span className="text-[11px] text-muted block">
              {product.weights.length > 1 ? 'يبدأ من' : 'السعر'}
            </span>
            <span className="font-extrabold text-base text-secondary">
              {formatPrice(startingPrice)}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleQuickAdd}
              className="bg-primary/10 text-primary hover:bg-primary hover:text-white p-2.5 rounded-xl transition-all duration-200"
              title="إضافة سريعة للسلة"
            >
              <ShoppingBag className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
