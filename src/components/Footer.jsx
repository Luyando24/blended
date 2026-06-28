import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { mockApi } from '../api/mockApi';
import { useCart } from '../context/CartContext';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const { triggerToast } = useCart();

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    setMessage('');

    try {
      const response = await mockApi.submitNewsletter(email);
      setMessage(response.message);
      triggerToast(response.message);
      setEmail('');
    } catch (err) {
      setMessage('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="bg-brand-charcoal text-white pt-16 pb-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 border-b border-white/10 pb-12 mb-8">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <h3 className="text-xl font-black tracking-tight text-white flex items-center">
              The Blend<span className="text-brand-green-400">'</span>d
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed max-w-xs">
              Clean-label, farm-fresh banana shakes and juices. Family-grown by Nalu Greenfield Ventures in Chongwe, Zambia. No artificial sweeteners, just pure nature.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="text-gray-400 hover:text-brand-yellow-400 transition-colors" aria-label="Instagram">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-brand-yellow-400 transition-colors" aria-label="Facebook">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links Col */}
          <div>
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-brand-yellow-400 mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link to="/" className="hover:text-brand-green-400 transition-colors">Home</Link></li>
              <li><Link to="/shop" className="hover:text-brand-green-400 transition-colors">Shop Shakes</Link></li>
              <li><Link to="/about" className="hover:text-brand-green-400 transition-colors">Our Story</Link></li>
              <li><Link to="/contact" className="hover:text-brand-green-400 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact Details Col */}
          <div className="space-y-3">
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-brand-yellow-400 mb-4">Farm & Office</h4>
            <p className="text-sm text-gray-300 flex items-start gap-2">
              <MapPin className="h-5 w-5 text-brand-green-400 flex-shrink-0" />
              <span>Nalu Greenfield Ventures Farm, Chongwe, Zambia</span>
            </p>
            <p className="text-sm text-gray-300 flex items-center gap-2">
              <Phone className="h-5 w-5 text-brand-green-400 flex-shrink-0" />
              <span>+260 570 260 374</span>
            </p>
            <p className="text-sm text-gray-300 flex items-center gap-2">
              <Mail className="h-5 w-5 text-brand-green-400 flex-shrink-0" />
              <span>info@theblendd.com</span>
            </p>
          </div>

          {/* Newsletter Col */}
          <div>
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-brand-yellow-400 mb-4">Stay Blended</h4>
            <p className="text-sm text-gray-300 mb-4">
              Subscribe to get recipes, farm updates, and exclusive discount codes!
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <div className="relative flex-grow">
                <input
                  type="email"
                  placeholder="Your email address"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/10 text-white rounded-xl py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-yellow-400 border border-white/10"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="bg-brand-yellow-400 hover:bg-brand-yellow-500 text-brand-charcoal px-4 rounded-xl flex items-center justify-center transition-colors disabled:opacity-50"
                aria-label="Subscribe"
              >
                {loading ? <span className="animate-spin h-4 w-4 border-2 border-brand-charcoal border-t-transparent rounded-full" /> : <Send className="h-4 w-4" />}
              </button>
            </form>
            {message && <p className="text-xs text-brand-yellow-400 mt-2">{message}</p>}
          </div>

        </div>

        {/* Bottom Col */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 mt-8 gap-4">
          <p>© {new Date().getFullYear()} The Blend'd. A Nalu Greenfield Ventures Brand. All rights reserved.</p>
          <div className="flex gap-4">
            <span className="text-[10px] bg-white/5 border border-white/10 px-2 py-0.5 rounded-full text-brand-green-400 font-semibold uppercase tracking-wider">
              100% Biodegradable Packaging
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
