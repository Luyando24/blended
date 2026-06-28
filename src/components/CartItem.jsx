import React from 'react';
import { Trash2 } from 'lucide-react';
import QuantitySelector from './QuantitySelector';
import { useCart } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  // Calculate customized price
  let basePrice = item.product.price;
  const customizationDescriptions = [];

  if (item.customizations.protein) {
    basePrice += 15.00;
    customizationDescriptions.push("Extra Protein (+K15.00)");
  }
  if (item.customizations.honey) {
    basePrice += 5.00;
    customizationDescriptions.push("Extra Honey (+K5.00)");
  }
  if (item.customizations.chia) {
    basePrice += 7.00;
    customizationDescriptions.push("Chia Seeds (+K7.00)");
  }
  if (item.customizations.milkType === 'oat') {
    basePrice += 10.00;
    customizationDescriptions.push("Oat Milk (+K10.00)");
  } else if (item.customizations.milkType === 'almond') {
    basePrice += 10.00;
    customizationDescriptions.push("Almond Milk (+K10.00)");
  } else {
    customizationDescriptions.push("Whole Milk");
  }

  const itemTotal = basePrice * item.quantity;

  return (
    <div className="flex items-center gap-4 py-4 border-b border-brand-charcoal/10 last:border-0">
      {/* Product Image */}
      <div className="w-20 h-20 bg-brand-yellow-50 rounded-xl overflow-hidden flex-shrink-0 border border-brand-charcoal/5">
        <img
          src={item.product.image_url}
          alt={item.product.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Item Details */}
      <div className="flex-grow min-w-0">
        <h4 className="font-bold text-base text-brand-charcoal truncate">
          {item.product.name}
        </h4>
        
        {/* Customization Badges */}
        <div className="flex flex-wrap gap-1 mt-1">
          {customizationDescriptions.map((desc, idx) => (
            <span
              key={idx}
              className="text-[10px] bg-brand-cream border border-brand-charcoal/5 text-brand-charcoal/70 px-2 py-0.5 rounded-full"
            >
              {desc}
            </span>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between gap-4">
          {/* Quantity selector */}
          <QuantitySelector
            quantity={item.quantity}
            onIncrease={() => updateQuantity(item.id, item.quantity + 1)}
            onDecrease={() => updateQuantity(item.id, item.quantity - 1)}
            size="sm"
          />

          {/* Delete action */}
          <button
            onClick={() => removeFromCart(item.id)}
            className="text-brand-charcoal/40 hover:text-red-500 transition-colors p-1.5 rounded-lg hover:bg-red-50"
            aria-label={`Remove ${item.product.name} from cart`}
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Pricing display */}
      <div className="text-right flex-shrink-0 flex flex-col justify-center min-w-[70px]">
        <span className="text-sm font-bold text-brand-charcoal">
          ZMW {itemTotal.toFixed(2)}
        </span>
        {item.quantity > 1 && (
          <span className="text-[10px] text-brand-charcoal/45 block mt-0.5">
            ZMW {basePrice.toFixed(2)} ea
          </span>
        )}
      </div>
    </div>
  );
};

export default CartItem;
