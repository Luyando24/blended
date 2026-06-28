import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { mockApi } from '../api/mockApi';
import { processMockPayment } from '../utils/payments';
import { generateWhatsAppUrl } from '../utils/whatsapp';
import Button from '../components/Button';
import LoadingSpinner from '../components/LoadingSpinner';
import { ArrowLeft, MessageSquare, CreditCard, ShoppingBag, Truck, Store } from 'lucide-react';

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, getSubtotal, clearCart, triggerToast } = useCart();
  const subtotal = getSubtotal();

  // Form States
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState('delivery'); // 'delivery' | 'pickup'
  const [paymentMethod, setPaymentMethod] = useState('whatsapp'); // 'whatsapp' | 'card'

  // Card Payment States
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');

  // UI States
  const [processing, setProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState('');

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <p className="text-brand-charcoal/60 font-bold mb-4">Your cart is empty. Cannot checkout.</p>
        <Link to="/shop" className="text-brand-green-600 font-extrabold hover:underline">
          Go to Shop
        </Link>
      </div>
    );
  }

  const deliveryFee = deliveryMethod === 'delivery' ? 15.00 : 0.00;
  const total = subtotal + deliveryFee;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setPaymentError('');

    // Common validations
    if (!customerName || !customerPhone || !customerEmail) {
      triggerToast("Please fill out all contact fields.", "error");
      return;
    }
    if (deliveryMethod === 'delivery' && !deliveryAddress) {
      triggerToast("Please enter a delivery address.", "error");
      return;
    }

    setProcessing(true);

    const orderData = {
      customerName,
      customerPhone,
      customerEmail,
      deliveryAddress: deliveryMethod === 'pickup' ? 'PICKUP IN STORE' : deliveryAddress,
      deliveryMethod,
      paymentMethod,
      items: cart.map(item => ({
        productId: item.productId,
        name: item.product.name,
        quantity: item.quantity,
        customizations: item.customizations
      })),
      subtotal,
      deliveryFee,
      total
    };

    try {
      if (paymentMethod === 'card') {
        // Validate card inputs
        if (!cardName || !cardNumber || !cardExpiry || !cardCvc) {
          throw new Error("Please complete all credit card fields.");
        }
        
        // Process Mock Stripe Payment
        const paymentResult = await processMockPayment({
          cardNumber,
          cardName,
          expiry: cardExpiry,
          cvc: cardCvc
        }, total);
        
        orderData.transactionId = paymentResult.transactionId;
        orderData.paymentStatus = 'Paid';
      } else {
        orderData.paymentStatus = 'Pending (WhatsApp / Mobile Money)';
      }

      // Create Order in Mock DB
      const createdOrder = await mockApi.createOrder(orderData);

      if (paymentMethod === 'whatsapp') {
        // Compile WhatsApp Message and redirect to WhatsApp
        const waUrl = generateWhatsAppUrl(createdOrder, cart, subtotal, deliveryFee, total);
        
        // Open WhatsApp in new window
        window.open(waUrl, '_blank');
        triggerToast("Order compiled! Opening WhatsApp chat...", "success");
      } else {
        triggerToast("Payment successful! Order confirmed.", "success");
      }

      // Clear the cart
      clearCart();
      
      // Navigate to confirmation page
      navigate(`/order-confirmation?orderId=${createdOrder.id}`);

    } catch (err) {
      setPaymentError(err.message || "An error occurred while processing checkout.");
      triggerToast(err.message || "Checkout failed", "error");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in text-left">
      <Link to="/cart" className="inline-flex items-center gap-2 text-sm font-bold text-brand-charcoal/60 hover:text-brand-green-600 transition-colors mb-8">
        <ArrowLeft className="h-4 w-4" /> Back to Cart
      </Link>

      <h1 className="text-3xl sm:text-5xl font-black text-brand-charcoal mb-8">Checkout</h1>

      {processing && <LoadingSpinner fullPage size="lg" />}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Forms */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Customer Details Section */}
          <div className="bg-white border border-brand-charcoal/5 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="font-extrabold text-brand-charcoal text-lg border-b border-brand-charcoal/5 pb-3">
              1. Contact Information
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-brand-charcoal/60 uppercase">Full Name</label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full bg-brand-cream border border-brand-charcoal/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green-500 text-brand-charcoal"
                />
              </div>
              
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-brand-charcoal/60 uppercase">Phone Number</label>
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="e.g. +260 970000000"
                  className="w-full bg-brand-cream border border-brand-charcoal/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green-500 text-brand-charcoal"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-brand-charcoal/60 uppercase">Email Address</label>
              <input
                type="email"
                required
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder="john@example.com"
                className="w-full bg-brand-cream border border-brand-charcoal/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green-500 text-brand-charcoal"
              />
            </div>
          </div>

          {/* Delivery Method Section */}
          <div className="bg-white border border-brand-charcoal/5 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="font-extrabold text-brand-charcoal text-lg border-b border-brand-charcoal/5 pb-3">
              2. Delivery Method
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setDeliveryMethod('delivery')}
                className={`p-4 rounded-2xl border text-left flex gap-3 items-center transition-all ${
                  deliveryMethod === 'delivery'
                    ? 'border-brand-green-600 bg-brand-green-50/50 text-brand-green-700'
                    : 'border-brand-charcoal/10 bg-white text-brand-charcoal hover:bg-brand-cream/50'
                }`}
              >
                <Truck className="h-5 w-5 flex-shrink-0" />
                <div>
                  <span className="block font-bold text-sm">Home Delivery</span>
                  <span className="block text-[10px] text-brand-charcoal/50 mt-0.5">ZMW 15.00 • 30-45 mins</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setDeliveryMethod('pickup')}
                className={`p-4 rounded-2xl border text-left flex gap-3 items-center transition-all ${
                  deliveryMethod === 'pickup'
                    ? 'border-brand-green-600 bg-brand-green-50/50 text-brand-green-700'
                    : 'border-brand-charcoal/10 bg-white text-brand-charcoal hover:bg-brand-cream/50'
                }`}
              >
                <Store className="h-5 w-5 flex-shrink-0" />
                <div>
                  <span className="block font-bold text-sm">Farm Pickup</span>
                  <span className="block text-[10px] text-brand-charcoal/50 mt-0.5">Free • Chongwe Farm</span>
                </div>
              </button>
            </div>

            {deliveryMethod === 'delivery' && (
              <div className="space-y-1.5 animate-fade-in pt-2">
                <label className="text-xs font-bold text-brand-charcoal/60 uppercase">Delivery Address</label>
                <textarea
                  required={deliveryMethod === 'delivery'}
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder="Street name, house number, area / landmark, Lusaka / Chongwe"
                  rows="3"
                  className="w-full bg-brand-cream border border-brand-charcoal/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green-500 text-brand-charcoal"
                />
              </div>
            )}
          </div>

          {/* Payment Method Section */}
          <div className="bg-white border border-brand-charcoal/5 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="font-extrabold text-brand-charcoal text-lg border-b border-brand-charcoal/5 pb-3">
              3. Payment Option
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setPaymentMethod('whatsapp')}
                className={`p-4 rounded-2xl border text-left flex gap-3 items-center transition-all ${
                  paymentMethod === 'whatsapp'
                    ? 'border-brand-green-600 bg-brand-green-50/50 text-brand-green-700'
                    : 'border-brand-charcoal/10 bg-white text-brand-charcoal hover:bg-brand-cream/50'
                }`}
              >
                <MessageSquare className="h-5 w-5 text-brand-green-600 flex-shrink-0" />
                <div>
                  <span className="block font-bold text-sm">WhatsApp Checkout</span>
                  <span className="block text-[10px] text-brand-charcoal/50 mt-0.5">MTN / Airtel Money pay</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`p-4 rounded-2xl border text-left flex gap-3 items-center transition-all ${
                  paymentMethod === 'card'
                    ? 'border-brand-green-600 bg-brand-green-50/50 text-brand-green-700'
                    : 'border-brand-charcoal/10 bg-white text-brand-charcoal hover:bg-brand-cream/50'
                }`}
              >
                <CreditCard className="h-5 w-5 text-purple-600 flex-shrink-0" />
                <div>
                  <span className="block font-bold text-sm">Stripe Card Test</span>
                  <span className="block text-[10px] text-brand-charcoal/50 mt-0.5">Simulated card payment</span>
                </div>
              </button>
            </div>

            {paymentMethod === 'card' && (
              <div className="space-y-4 border border-brand-charcoal/10 rounded-2xl p-4 bg-brand-cream/30 animate-fade-in">
                <span className="text-[10px] bg-purple-100 text-purple-800 font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider">
                  Stripe Simulation Mode
                </span>
                
                <div className="space-y-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-brand-charcoal/60 uppercase">Name on Card</label>
                    <input
                      type="text"
                      required={paymentMethod === 'card'}
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      placeholder="Jane Doe"
                      className="w-full bg-white border border-brand-charcoal/10 rounded-xl py-2 px-3 text-xs focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-brand-charcoal/60 uppercase">Card Number</label>
                    <input
                      type="text"
                      required={paymentMethod === 'card'}
                      value={cardNumber}
                      onChange={(e) => {
                        // Format credit card with spaces
                        const val = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
                        const matches = val.match(/\d{4,16}/g);
                        const match = (matches && matches[0]) || '';
                        const parts = [];

                        for (let i = 0, len = match.length; i < len; i += 4) {
                          parts.push(match.substring(i, i + 4));
                        }

                        if (parts.length > 0) {
                          setCardNumber(parts.join(' '));
                        } else {
                          setCardNumber(val);
                        }
                      }}
                      placeholder="4242 4242 4242 4242"
                      maxLength="19"
                      className="w-full bg-white border border-brand-charcoal/10 rounded-xl py-2 px-3 text-xs focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                    <span className="text-[9px] text-brand-charcoal/45 font-semibold block">
                      *Use 4242 4242 4242 4242 for test success. Use number ending in 9999 for test decline.
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-brand-charcoal/60 uppercase">Expiry Date</label>
                      <input
                        type="text"
                        required={paymentMethod === 'card'}
                        value={cardExpiry}
                        onChange={(e) => {
                          let val = e.target.value.replace(/[^0-9]/g, '');
                          if (val.length > 2) {
                            val = val.substring(0, 2) + '/' + val.substring(2, 4);
                          }
                          setCardExpiry(val);
                        }}
                        placeholder="MM/YY"
                        maxLength="5"
                        className="w-full bg-white border border-brand-charcoal/10 rounded-xl py-2 px-3 text-xs focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-brand-charcoal/60 uppercase">CVC</label>
                      <input
                        type="password"
                        required={paymentMethod === 'card'}
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value.replace(/[^0-9]/g, ''))}
                        placeholder="123"
                        maxLength="3"
                        className="w-full bg-white border border-brand-charcoal/10 rounded-xl py-2 px-3 text-xs focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === 'whatsapp' && (
              <div className="p-4 border border-brand-green-200 bg-brand-green-50/20 rounded-2xl flex gap-3 text-xs text-brand-charcoal/80 leading-normal font-medium">
                <span className="text-sm font-bold text-brand-green-700">Notice:</span>
                <p>
                  <strong>How WhatsApp checkout works:</strong> Clicking compile will register your order, open WhatsApp with a structured order receipt, and connect you directly with us to complete mobile money (Airtel/MTN) payment and delivery scheduling!
                </p>
              </div>
            )}

            {paymentError && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-600 font-bold">
                ⚠️ {paymentError}
              </div>
            )}
          </div>

        </div>

        {/* Right Side: Totals Summary */}
        <div className="lg:col-span-4 bg-white border border-brand-charcoal/5 rounded-3xl p-6 shadow-sm space-y-6">
          <h3 className="font-extrabold text-brand-charcoal text-lg border-b border-brand-charcoal/5 pb-4">
            Items Review
          </h3>

          <div className="divide-y divide-brand-charcoal/5 max-h-[220px] overflow-y-auto pr-2 no-scrollbar">
            {cart.map((item) => (
              <div key={item.id} className="py-2.5 flex items-center justify-between text-xs gap-3">
                <div className="min-w-0">
                  <span className="font-bold text-brand-charcoal block truncate">{item.product.name}</span>
                  <span className="text-brand-charcoal/50 block font-bold mt-0.5">Qty {item.quantity}</span>
                </div>
                <span className="font-bold text-brand-charcoal flex-shrink-0">
                  ZMW {(item.product.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-3 text-xs border-t border-brand-charcoal/5 pt-4">
            <div className="flex justify-between text-brand-charcoal/65 font-bold">
              <span>Subtotal</span>
              <span>ZMW {subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-brand-charcoal/65 font-bold">
              <span>Delivery Fee</span>
              <span>ZMW {deliveryFee.toFixed(2)}</span>
            </div>
            <hr className="border-brand-charcoal/5 my-1" />
            <div className="flex justify-between text-brand-charcoal text-sm font-black">
              <span>Grand Total</span>
              <span className="text-base text-brand-green-600">ZMW {total.toFixed(2)}</span>
            </div>
          </div>

          <Button
            type="submit"
            variant="secondary"
            className="w-full py-4 text-sm font-bold uppercase tracking-wider"
          >
            {paymentMethod === 'whatsapp' ? (
              <span className="flex items-center justify-center gap-1.5">
                <MessageSquare className="h-4.5 w-4.5" /> Complete via WhatsApp
              </span>
            ) : (
              <span className="flex items-center justify-center gap-1.5">
                <ShoppingBag className="h-4.5 w-4.5" /> Pay ZMW {total.toFixed(2)}
              </span>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
