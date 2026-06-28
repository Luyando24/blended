import React from 'react';

const LoadingSpinner = ({ size = 'md', color = 'green', fullPage = false }) => {
  const sizes = {
    sm: 'h-6 w-6 border-2',
    md: 'h-10 w-10 border-3',
    lg: 'h-16 w-16 border-4',
  };

  const colors = {
    green: 'border-brand-green-500 border-t-transparent',
    yellow: 'border-brand-yellow-400 border-t-transparent',
    charcoal: 'border-brand-charcoal border-t-transparent',
  };

  const spinner = (
    <div className="flex flex-col items-center justify-center space-y-3 animate-fade-in">
      <div
        className={`animate-spin rounded-full ${sizes[size]} ${colors[color]}`}
        role="status"
        aria-label="loading"
      />
      <span className="text-xs font-semibold uppercase tracking-wider text-brand-charcoal/60">
        Blending fresh goodness...
      </span>
    </div>
  );

  if (fullPage) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-brand-cream/80 backdrop-blur-sm">
        {spinner}
      </div>
    );
  }

  return spinner;
};

export default LoadingSpinner;
