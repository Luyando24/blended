import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import { mockApi } from '../api/mockApi';
import { useCart } from '../context/CartContext';
import Button from '../components/Button';

const Contact = () => {
  const { triggerToast } = useCart();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setLoading(true);
    try {
      const response = await mockApi.submitContact({ name, email, message });
      setSuccess(true);
      triggerToast(response.message, "success");
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      triggerToast("Failed to submit message. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in pb-16">
      
      {/* Header Banner */}
      <section className="bg-brand-yellow-50/40 py-16 border-b border-brand-charcoal/5 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-green-600 bg-brand-green-100 px-3 py-1 rounded-full">
            Get In Touch
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-brand-charcoal">
            Contact The Blend'd
          </h1>
          <p className="text-sm sm:text-base text-brand-charcoal/60 leading-relaxed max-w-xl mx-auto">
            Questions about our farm, bulk orders, catering, or suggestions? Send us a message!
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column - Contact Details */}
        <div className="lg:col-span-5 space-y-8 text-left">
          <div className="space-y-3">
            <h2 className="text-2xl font-extrabold text-brand-charcoal">Farm Information</h2>
            <p className="text-sm text-brand-charcoal/60 leading-relaxed">
              We are located in Chongwe, just off the Great East Road. Come visit us at the orchard or contact us through any of our channels below.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex gap-4 items-start">
              <div className="p-3 bg-brand-green-50 text-brand-green-700 rounded-xl flex-shrink-0">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-wider font-extrabold text-brand-charcoal/45">Our Location</h4>
                <p className="text-sm font-bold text-brand-charcoal mt-1">
                  Nalu Greenfield Ventures Farm,<br />
                  Chongwe, Lusaka Province, Zambia
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="p-3 bg-brand-green-50 text-brand-green-700 rounded-xl flex-shrink-0">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-wider font-extrabold text-brand-charcoal/45">Phone & WhatsApp</h4>
                <p className="text-sm font-bold text-brand-charcoal mt-1">
                  +260 570 260 374
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="p-3 bg-brand-green-50 text-brand-green-700 rounded-xl flex-shrink-0">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-wider font-extrabold text-brand-charcoal/45">Email</h4>
                <p className="text-sm font-bold text-brand-charcoal mt-1">
                  info@theblendd.com
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="p-3 bg-brand-green-50 text-brand-green-700 rounded-xl flex-shrink-0">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-wider font-extrabold text-brand-charcoal/45">Business Hours</h4>
                <p className="text-sm font-bold text-brand-charcoal mt-1">
                  Monday - Saturday: 08:00 - 17:00<br />
                  Sunday: Closed (Farm Resting)
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Contact Form */}
        <div className="lg:col-span-7 bg-white border border-brand-charcoal/5 rounded-3xl p-6 sm:p-10 shadow-sm text-left">
          {success ? (
            <div className="py-10 text-center space-y-4 animate-fade-in">
              <CheckCircle2 className="h-16 w-16 text-brand-green-600 mx-auto" />
              <h3 className="text-xl font-extrabold text-brand-charcoal">Message Sent Successfully!</h3>
              <p className="text-xs sm:text-sm text-brand-charcoal/60 max-w-sm mx-auto leading-relaxed">
                Thank you for contacting us. One of our team representatives will get back to you shortly.
              </p>
              <button
                onClick={() => setSuccess(false)}
                className="text-brand-green-600 font-extrabold hover:underline text-xs"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <h3 className="font-extrabold text-brand-charcoal text-lg border-b border-brand-charcoal/5 pb-3">
                Send us a Message
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-brand-charcoal/60 uppercase">Your Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Doe"
                    className="w-full bg-brand-cream border border-brand-charcoal/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green-500 text-brand-charcoal"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-brand-charcoal/60 uppercase">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jane@example.com"
                    className="w-full bg-brand-cream border border-brand-charcoal/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green-500 text-brand-charcoal"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-brand-charcoal/60 uppercase">Message</label>
                <textarea
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help you? Write your questions or custom order details here..."
                  rows="5"
                  className="w-full bg-brand-cream border border-brand-charcoal/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green-500 text-brand-charcoal"
                />
              </div>

              <Button
                type="submit"
                variant="secondary"
                disabled={loading}
                className="w-full py-4 text-sm uppercase tracking-wider"
              >
                {loading ? (
                  <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" />
                ) : (
                  <span className="flex items-center justify-center gap-1.5">
                    <Send className="h-4 w-4" /> Send Message
                  </span>
                )}
              </Button>
            </form>
          )}
        </div>

      </section>
    </div>
  );
};

export default Contact;
