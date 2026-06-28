import React from 'react';
import { Minus, Plus } from 'lucide-react';

const QuantitySelector = ({ quantity, onIncrease, onDecrease, disabled = false, size = 'md' }) => {
  const sizeClasses = {
    sm: {
      btn: 'p-1',
      text: 'w-6 text-xs',
      container: 'gap-1',
    },
    md: {
      btn: 'p-1.5',
      text: 'w-8 text-sm',
      container: 'gap-2',
    },
    lg: {
      btn: 'p-2.5',
      text: 'w-12 text-base font-semibold',
      container: 'gap-3',
    },
  };

  const currentSize = sizeClasses[size] || sizeClasses.md;

  return (
    <div className={`flex items-center border border-brand-charcoal/20 rounded-full bg-white px-2 py-1 shadow-sm ${currentSize.container}`}>
      <button
        type="button"
        onClick={onDecrease}
        disabled={disabled || quantity <= 1}
        className={`${currentSize.btn} rounded-full hover:bg-brand-cream/80 text-brand-charcoal transition-colors disabled:opacity-30 disabled:hover:bg-transparent`}
        aria-label="Decrease quantity"
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className={`text-center font-bold text-brand-charcoal ${currentSize.text}`}>
        {quantity}
      </span>
      <button
        type="button"
        onClick={onIncrease}
        disabled={disabled}
        className={`${currentSize.btn} rounded-full hover:bg-brand-cream/80 text-brand-charcoal transition-colors disabled:opacity-30`}
        aria-label="Increase quantity"
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
};

export default QuantitySelector;
