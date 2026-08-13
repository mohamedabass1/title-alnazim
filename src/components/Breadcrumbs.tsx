import React from 'react';
import { ChevronLeft, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  onClick?: () => void;
  active?: boolean;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items }) => {
  return (
    <nav className="flex items-center gap-2 text-sm text-muted py-3 px-1 overflow-x-auto whitespace-nowrap scrollbar-none">
      <button
        type="button"
        onClick={items[0]?.onClick}
        className="flex items-center gap-1 hover:text-accent transition-colors"
      >
        <Home className="w-4 h-4" />
        <span>الرئيسية</span>
      </button>

      {items.slice(1).map((item, idx) => (
        <React.Fragment key={idx}>
          <ChevronLeft className="w-4 h-4 text-border shrink-0" />
          {item.active ? (
            <span className="font-semibold text-text truncate max-w-[200px]">
              {item.label}
            </span>
          ) : (
            <button
              type="button"
              onClick={item.onClick}
              className="hover:text-accent transition-colors truncate max-w-[150px]"
            >
              {item.label}
            </button>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};
