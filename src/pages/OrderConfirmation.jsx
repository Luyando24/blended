import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { mockApi } from '../api/mockApi';
import LoadingSpinner from '../components/LoadingSpinner';
import Button from '../components/Button';
import { CheckCircle, Calendar, ShieldAlert, ShoppingBag } from 'lucide-react';

const OrderConfirmation = () => {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('orderId');
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (orderId) {
      mockApi.getOrder(orderId)
        .then((data) => {
          setOrder(data);
          setLoading(false);
        })
        .catch((err) => {
          setError(err.message);
          setLoading(false);
        });
    } else {
      setError("No order reference provided.");
      setLoading(false);
    }
  }, [orderId]);

  if (loading) {
    return (
      <div className="py-24">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center animate-fade-in">
        <div className="max-w-md mx-auto bg-white border border-brand-charcoal/5 rounded-3xl p-8 shadow-sm space-y-4">
          <ShieldAlert className="h-12 w-12 text-red-500 mx-auto" />
          <h2 className="text-xl font-extrabold text-brand-charcoal">Confirmation Error</h2>
          <p className="text-sm text-brand-charcoal/60 leading-relaxed">
            {error || "Could not retrieve order details. Please contact support."}
          </p>
          <Link to="/" className="block pt-2">
            <Button variant="outline" className="w-full">
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-16 animate-fade-in text-left">
      <div className="bg-white border border-brand-charcoal/5 rounded-3xl p-8 sm:p-12 shadow-sm space-y-8">
        
        {/* Success Header */}
        <div className="text-center space-y-3">
          <CheckCircle className="h-16 w-16 text-brand-green-600 mx-auto" />
          <h1 className="text-2xl sm:text-4xl font-extrabold text-brand-charcoal">Order Confirmed!</h1>
          <p className="text-sm text-brand-charcoal/60 max-w-md mx-auto">
            Thank you for ordering with The Blend'd! Your freshly-blended shake is being prepared.
          </p>
        </div>

        {/* Order Meta Info */}
        <div className="grid grid-cols-2 gap-4 border-y border-brand-charcoal/5 py-5 text-xs font-bold text-brand-charcoal/80">
          <div>
            <span className="text-brand-charcoal/40 uppercase tracking-wider block text-[10px] mb-1">Order Reference</span>
            <span className="text-sm text-brand-charcoal">{order.id}</span>
          </div>
          <div>
            <span className="text-brand-charcoal/40 uppercase tracking-wider block text-[10px] mb-1">Status</span>
            <span className="text-xs bg-brand-green-100 text-brand-green-700 px-2 py-0.5 rounded-full inline-block mt-0.5">
              {order.status}
            </span>
          </div>
        </div>

        {/* Order Details list */}
        <div className="space-y-4">
          <h3 className="font-extrabold text-brand-charcoal text-base">Order Details</h3>
          
          <div className="divide-y divide-brand-charcoal/5">
            {order.items.map((item, index) => (
              <div key={index} className="py-3 flex items-center justify-between text-xs font-bold">
                <div>
                  <span className="text-brand-charcoal block">{item.name} x {item.quantity}</span>
                  {/* Customizations summary */}
                  {item.customizations && (
                    <span className="text-[10px] text-brand-charcoal/50 font-medium block mt-0.5">
                      Base: {item.customizations.milkType} milk
                      {item.customizations.protein && " + Extra Protein"}
                      {item.customizations.honey && " + Extra Honey"}
                      {item.customizations.chia && " + Chia Seeds"}
                    </span>
                  )}
                </div>
                <span className="text-brand-charcoal">
                  {/* Prices calculated client-side in order summary */}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing Summary */}
        <div className="bg-brand-cream border border-brand-charcoal/5 rounded-2xl p-5 space-y-3 text-xs font-bold">
          <div className="flex justify-between text-brand-charcoal/60">
            <span>Subtotal</span>
            <span>ZMW {order.subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-brand-charcoal/60">
            <span>Delivery Fee</span>
            <span>ZMW {order.deliveryFee.toFixed(2)}</span>
          </div>
          <hr className="border-brand-charcoal/5 my-1" />
          <div className="flex justify-between text-brand-charcoal text-sm font-extrabold">
            <span>Total Paid/Due</span>
            <span className="text-brand-green-600">ZMW {order.total.toFixed(2)}</span>
          </div>
        </div>

        {/* Delivery/Pickup Details Info */}
        <div className="space-y-3 bg-brand-green-50/20 border border-brand-green-100 rounded-2xl p-5 text-xs text-brand-charcoal/80">
          <h4 className="font-bold text-brand-green-700 flex items-center gap-1.5">
            <Calendar className="h-4 w-4" /> Fulfillment Information
          </h4>
          <p className="leading-relaxed">
            <strong>Method:</strong> {order.deliveryMethod === 'delivery' ? 'Home Delivery' : 'Farm Pickup'}<br />
            <strong>Customer:</strong> {order.customerName} ({order.customerPhone})<br />
            {order.deliveryMethod === 'delivery' && (
              <>
                <strong>Delivery Address:</strong> {order.deliveryAddress}
              </>
            )}
          </p>
          {order.paymentMethod === 'whatsapp' && (
            <p className="text-[10px] text-brand-green-700 mt-2 bg-brand-green-100/50 p-2 rounded-lg leading-normal font-semibold">
              Please make sure you sent the compiled receipt via WhatsApp! Our team will verify your Airtel/MTN Money payment and call you to confirm dispatch.
            </p>
          )}
        </div>

        {/* CTA */}
        <div className="pt-4 text-center">
          <Link to="/shop">
            <Button variant="secondary" className="w-full sm:w-auto px-10 py-4 font-bold flex items-center justify-center gap-2 mx-auto">
              <ShoppingBag className="h-4.5 w-4.5" /> Continue Shopping
            </Button>
          </Link>
        </div>

      </div>
    </div>
  );
};

export default OrderConfirmation;
