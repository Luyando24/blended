import React from 'react';

const Button = ({
  children,
  variant = 'primary',
  type = 'button',
  onClick,
  disabled = false,
  className = '',
  ...props
}) => {
  const baseStyles = 'px-6 py-3 font-semibold rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 flex items-center justify-center gap-2 text-sm shadow-sm';
  
  const variants = {
    primary: 'bg-brand-yellow-400 hover:bg-brand-yellow-500 text-brand-charcoal focus:ring-brand-yellow-500 active:scale-98',
    secondary: 'bg-brand-green-600 hover:bg-brand-green-700 text-white focus:ring-brand-green-500 active:scale-98',
    outline: 'border-2 border-brand-charcoal text-brand-charcoal hover:bg-brand-charcoal hover:text-white focus:ring-brand-charcoal active:scale-98',
    text: 'text-brand-charcoal hover:text-brand-green-600 shadow-none px-4 py-2 hover:bg-brand-green-50',
    danger: 'bg-red-500 hover:bg-red-600 text-white focus:ring-red-400 active:scale-98',
  };

  const disabledStyles = 'opacity-50 cursor-not-allowed transform-none active:scale-100';

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${disabled ? disabledStyles : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
