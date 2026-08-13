import React from 'react';
import { Minus, Plus } from 'lucide-react';

interface QuantitySelectorProps {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  min?: number;
  size?: 'sm' | 'md' | 'lg';
}

export const QuantitySelector: React.FC<QuantitySelectorProps> = ({
  quantity,
  onIncrease,
  onDecrease,
  min = 1,
  size = 'md'
}) => {
  const sizeClasses = {
    sm: 'h-8 text-xs px-2',
    md: 'h-10 text-sm px-3',
    lg: 'h-12 text-base px-4'
  };

  const btnClasses = {
    sm: 'w-6 h-6 text-xs',
    md: 'w-8 h-8 text-sm',
    lg: 'w-10 h-10 text-base'
  };

  return (
    <div className={`inline-flex items-center gap-1.5 border border-border rounded-lg bg-surface ${sizeClasses[size]}`}>
      <button
        type="button"
        onClick={onDecrease}
        disabled={quantity <= min}
        className={`flex items-center justify-center rounded-md hover:bg-background text-text disabled:opacity-30 disabled:cursor-not-allowed transition-colors ${btnClasses[size]}`}
        aria-label="إنقاص الكمية"
      >
        <Minus className="w-3.5 h-3.5" />
      </button>

      <span className="w-8 text-center font-bold text-text select-none">
        {quantity}
      </span>

      <button
        type="button"
        onClick={onIncrease}
        className={`flex items-center justify-center rounded-md hover:bg-background text-text transition-colors ${btnClasses[size]}`}
        aria-label="زيادة الكمية"
      >
        <Plus className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
