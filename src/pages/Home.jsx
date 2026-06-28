import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Dumbbell, Leaf } from 'lucide-react';
import { mockApi } from '../api/mockApi';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import Button from '../components/Button';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    mockApi.getProducts().then((data) => {
      // Get 4-6 in-stock products
      setFeaturedProducts(data.filter((p) => p.in_stock).slice(0, 4));
      setLoading(false);
    });
  }, []);

  const valueProps = [
    {
      icon: <ShieldCheck className="h-8 w-8 text-brand-green-600" />,
      title: "100% Clean Label",
      description: "Absolutely no artificial sweeteners, colors, or preservatives. Just pure bananas and clean ingredients."
    },
    {
      icon: <Dumbbell className="h-8 w-8 text-brand-green-600" />,
      title: "Gym & Fitness Friendly",
      description: "Rich in natural potassium, low-glycemic carbs, and custom protein add-ons. The perfect pre- or post-workout recovery shake."
    },
    {
      icon: <Leaf className="h-8 w-8 text-brand-green-600" />,
      title: "Biodegradable Packaging",
      description: "We love our earth. Every shake is served in 100% biodegradable cups and straws made from plant starch."
    }
  ];

  return (
    <div className="animate-fade-in pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-[85vh] flex items-center justify-center bg-brand-charcoal text-brand-charcoal py-24 px-4 sm:px-6 lg:px-8 border-b border-brand-charcoal/5">
        {/* Background Image with Cover */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 scale-102"
          style={{ backgroundImage: `url('/images/cover.png')` }}
        />
        {/* Dark overlay for rich depth */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[1.5px]" />

        {/* Content - Glassmorphism Card */}
        <div className="relative z-10 max-w-3xl w-full mx-auto text-center px-6 py-12 sm:py-16 rounded-3xl bg-brand-cream/90 backdrop-blur-md border border-white/40 shadow-2xl space-y-6 animate-slide-up">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-brand-green-100 text-brand-green-800 text-xs font-black uppercase tracking-widest shadow-sm">
            100% Farm-Grown
          </span>
          
          <h1 className="text-4xl sm:text-6xl font-black text-brand-charcoal leading-[1.1] tracking-tight">
            Fresh Chongwe Bananas.<br />
            <span className="text-brand-green-600">Pure Blended Goodness.</span>
          </h1>
          
          <p className="text-sm sm:text-base text-brand-charcoal/75 max-w-xl mx-auto leading-relaxed font-semibold">
            Farm-grown in Chongwe, Zambia. We blend our fresh bananas into rich, clean-label shakes. Zero preservatives. Zero guilt.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link to="/shop" className="w-full sm:w-auto">
              <Button variant="secondary" className="w-full sm:w-auto text-base px-8 py-4 font-bold">
                Shop Shakes <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link to="/about" className="w-full sm:w-auto">
              <Button variant="outline" className="w-full sm:w-auto text-base px-8 py-4 font-bold">
                Our Farm Story
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why The Blend'd (Value Props) */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-brand-charcoal sm:text-4xl mb-4">
            Why The Blend'd?
          </h2>
          <p className="text-base text-brand-charcoal/65">
            We do shakes differently. Here is what makes our farm-grown blends exceptional.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {valueProps.map((prop, idx) => (
            <div
              key={idx}
              className="bg-white p-8 rounded-2xl border border-brand-charcoal/5 shadow-sm hover:shadow-md hover:border-brand-green-500/20 transition-all duration-300 text-left space-y-4"
            >
              <div className="p-3 bg-brand-green-50 w-fit rounded-xl">
                {prop.icon}
              </div>
              <h3 className="text-lg font-bold text-brand-charcoal">{prop.title}</h3>
              <p className="text-sm text-brand-charcoal/65 leading-relaxed">
                {prop.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Flavors */}
      <section className="bg-brand-yellow-50/20 py-20 border-y border-brand-charcoal/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
            <div className="text-left">
              <h2 className="text-3xl font-extrabold text-brand-charcoal sm:text-4xl mb-3">
                Featured Flavors
              </h2>
              <p className="text-base text-brand-charcoal/65">
                Our customer favorites, freshly blended and ready to serve.
              </p>
            </div>
            <Link to="/shop">
              <Button variant="outline" className="group">
                View All Flavors <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          {loading ? (
            <div className="py-16">
              <LoadingSpinner />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Story Teaser Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 relative">
          <img
            src="/images/single-landscpae.png"
            alt="Banana Farm in Chongwe"
            className="w-full object-cover rounded-3xl shadow-lg border-2 border-brand-charcoal/5"
          />
          <div className="absolute -bottom-4 -right-4 bg-brand-green-600 text-white font-extrabold py-3 px-5 rounded-2xl shadow-lg text-sm text-left">
            Farm-to-Cup
            <span className="block text-xs font-medium text-brand-green-100">Zambian Owned</span>
          </div>
        </div>

        <div className="lg:col-span-7 text-left space-y-6">
          <span className="text-sm font-bold uppercase tracking-wider text-brand-green-600">
            Nalu Greenfield Ventures
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-charcoal">
            Blended with Pride on the Farm
          </h2>
          <p className="text-sm sm:text-base text-brand-charcoal/70 leading-relaxed">
            Our bananas are grown under the warm Zambian sun on our farm in Chongwe. We hand-harvest them to ensure maximum sweetness and creaminess. 
          </p>
          <p className="text-sm sm:text-base text-brand-charcoal/70 leading-relaxed">
            By blending right at the source, we support our community, ensure farm-fresh quality, and reuse agricultural waste to fertilize future crops. Every cup tells a story of local farming.
          </p>
          <div className="pt-2">
            <Link to="/about">
              <Button variant="secondary" className="group">
                Read Our Full Story <ArrowRight className="h-4.5 w-4.5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
