import React, { useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { X, CheckCircle, Info, AlertTriangle } from 'lucide-react';

const Toast = () => {
  const { toast, closeToast } = useCart();

  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => {
        closeToast();
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [toast.show, closeToast]);

  if (!toast.show) return null;

  const bgColors = {
    success: 'bg-brand-green-50 border-brand-green-200 text-brand-charcoal',
    info: 'bg-blue-50 border-blue-200 text-brand-charcoal',
    warning: 'bg-amber-50 border-amber-200 text-brand-charcoal',
    error: 'bg-red-50 border-red-200 text-brand-charcoal',
  };

  const icons = {
    success: <CheckCircle className="h-5 w-5 text-brand-green-600 flex-shrink-0" />,
    info: <Info className="h-5 w-5 text-blue-600 flex-shrink-0" />,
    warning: <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0" />,
    error: <AlertTriangle className="h-5 w-5 text-red-600 flex-shrink-0" />,
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-slide-up max-w-sm w-full">
      <div className={`flex items-start gap-3 p-4 border rounded-xl shadow-lg glass ${bgColors[toast.type]}`}>
        {icons[toast.type]}
        <div className="flex-1 text-sm font-medium leading-5">
          {toast.message}
        </div>
        <button
          onClick={closeToast}
          className="text-brand-charcoal/40 hover:text-brand-charcoal/80 transition-colors p-0.5 rounded-lg hover:bg-black/5"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export default Toast;
