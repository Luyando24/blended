import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import Button from '../components/Button';
import { ArrowLeft, ShoppingCart, Lock } from 'lucide-react';

const Cart = () => {
  const { cart, getSubtotal } = useCart();
  const subtotal = getSubtotal();
  const deliveryFee = subtotal > 0 ? 15.00 : 0.00; // Mock delivery fee (ZMW 15)
  const total = subtotal + deliveryFee;

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center animate-fade-in">
        <div className="bg-white border border-brand-charcoal/5 rounded-3xl p-16 max-w-lg mx-auto shadow-sm space-y-6">
          <div className="bg-brand-yellow-50 p-4 w-fit rounded-full mx-auto">
            <ShoppingCart className="h-12 w-12 text-brand-yellow-500" />
          </div>
          <h2 className="text-2xl font-black text-brand-charcoal">Your Cart is Empty</h2>
          <p className="text-sm text-brand-charcoal/60 leading-relaxed">
            Looks like you haven't added any fresh banana shakes to your cart yet. Let's head over to the bar!
          </p>
          <Link to="/shop" className="block pt-2">
            <Button variant="secondary" className="w-full">
              Explore Shakes
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in text-left">
      <h1 className="text-3xl sm:text-5xl font-black text-brand-charcoal mb-8">
        Your Cart
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column - Cart Items */}
        <div className="lg:col-span-8 bg-white border border-brand-charcoal/5 rounded-3xl p-6 shadow-sm space-y-2">
          <div className="flex justify-between items-center border-b border-brand-charcoal/10 pb-4">
            <h3 className="font-extrabold text-brand-charcoal text-lg">Shake Order</h3>
            <span className="text-xs text-brand-charcoal/50 font-bold">{cart.length} unique item(s)</span>
          </div>

          <div className="divide-y divide-brand-charcoal/5">
            {cart.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          <div className="pt-4 flex justify-between items-center">
            <Link to="/shop" className="inline-flex items-center gap-2 text-xs font-bold text-brand-green-600 hover:text-brand-green-700 transition-colors">
              <ArrowLeft className="h-4 w-4" /> Add More Shakes
            </Link>
          </div>
        </div>

        {/* Right Column - Summary & Checkout */}
        <div className="lg:col-span-4 bg-white border border-brand-charcoal/5 rounded-3xl p-6 shadow-sm space-y-6">
          <h3 className="font-extrabold text-brand-charcoal text-lg border-b border-brand-charcoal/5 pb-4">
            Order Summary
          </h3>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-brand-charcoal/70 font-semibold">
              <span>Subtotal</span>
              <span>ZMW {subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-brand-charcoal/70 font-semibold">
              <span>Estimated Delivery Fee</span>
              <span>ZMW {deliveryFee.toFixed(2)}</span>
            </div>
            <p className="text-[10px] text-brand-charcoal/40 leading-normal font-bold">
              *Delivery fee is updated based on pickup selection during checkout.
            </p>
            <hr className="border-brand-charcoal/5 my-2" />
            <div className="flex justify-between text-brand-charcoal text-base font-extrabold">
              <span>Estimated Total</span>
              <span className="text-lg text-brand-green-600">ZMW {total.toFixed(2)}</span>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <Link to="/checkout" className="block w-full">
              <Button variant="secondary" className="w-full py-4 text-base">
                Proceed to Checkout
              </Button>
            </Link>
            
            <div className="flex items-center justify-center gap-1.5 text-[10px] text-brand-charcoal/40 font-bold uppercase tracking-wider">
              <Lock className="h-3.5 w-3.5" /> Secure Checkout
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
