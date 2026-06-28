import React, { useState, useEffect } from 'react';
import { mockApi } from '../api/mockApi';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { Filter, SlidersHorizontal } from 'lucide-react';

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedTag, setSelectedTag] = useState('all');
  const [maxPrice, setMaxPrice] = useState(60);
  const [sortBy, setSortBy] = useState('default');

  useEffect(() => {
    mockApi.getProducts().then((data) => {
      setProducts(data);
      setLoading(false);
    });
  }, []);

  // Get all unique tags across products
  const allTags = ['all', ...new Set(products.flatMap((p) => p.dietary_tags || []))];

  // Filtering Logic
  const filteredProducts = products.filter((product) => {
    const matchesTag = selectedTag === 'all' || product.dietary_tags.includes(selectedTag);
    const matchesPrice = product.price <= maxPrice;
    return matchesTag && matchesPrice;
  });

  // Sorting Logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') {
      return a.price - b.price;
    }
    if (sortBy === 'price-high') {
      return b.price - a.price;
    }
    if (sortBy === 'name-asc') {
      return a.name.localeCompare(b.name);
    }
    return 0; // default (id order)
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
      
      {/* Header */}
      <div className="text-left mb-10">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-green-600 bg-brand-green-50 px-3 py-1 rounded-full">
          The Blend'd Bar
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-brand-charcoal mt-3 mb-2">
          Explore Our Flavors
        </h1>
        <p className="text-sm sm:text-base text-brand-charcoal/60 max-w-xl">
          Freshly blended daily with raw farm bananas. Choose from our 7 signature flavors and customize to your taste.
        </p>
      </div>

      {loading ? (
        <div className="py-24">
          <LoadingSpinner size="lg" />
        </div>
      ) : (
        <>
          {/* Mobile Filter Toggle */}
          <div className="lg:hidden mb-6">
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="w-full flex items-center justify-center gap-2 bg-brand-charcoal text-white hover:bg-brand-green-600 transition-colors py-3.5 rounded-xl font-bold shadow-sm"
            >
              <Filter className="h-4 w-4" />
              {isFilterOpen ? 'Hide Filters' : 'Show Filters & Sort'}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
            
            {/* Sidebar Controls */}
            <aside className={`bg-white p-6 border border-brand-charcoal/5 rounded-2xl shadow-sm text-left lg:sticky lg:top-24 space-y-6 ${isFilterOpen ? 'block mb-4' : 'hidden lg:block'}`}>
            <div className="flex items-center gap-2 border-b border-brand-charcoal/5 pb-3">
              <SlidersHorizontal className="h-5 w-5 text-brand-green-600" />
              <h3 className="font-bold text-brand-charcoal text-lg">Filters</h3>
            </div>

            {/* Filter by Dietary Tags */}
            <div className="space-y-3">
              <h4 className="text-xs uppercase tracking-wider font-extrabold text-brand-charcoal/45">Dietary Profile</h4>
              <div className="flex flex-col gap-1.5">
                {allTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setSelectedTag(tag)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all duration-200 capitalize flex items-center justify-between ${
                      selectedTag === tag
                        ? 'bg-brand-green-500 text-white shadow-sm'
                        : 'text-brand-charcoal/70 hover:bg-brand-green-50'
                    }`}
                  >
                    <span>{tag.replace('-', ' ')}</span>
                    {selectedTag === tag && <span className="h-1.5 w-1.5 bg-white rounded-full"></span>}
                  </button>
                ))}
              </div>
            </div>

            {/* Filter by Price */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <h4 className="text-xs uppercase tracking-wider font-extrabold text-brand-charcoal/45">Max Price</h4>
                <span className="text-xs font-black text-brand-green-600">ZMW {maxPrice}</span>
              </div>
              <input
                type="range"
                min="35"
                max="60"
                step="5"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full h-1.5 bg-brand-cream border border-brand-charcoal/5 rounded-lg appearance-none cursor-pointer accent-brand-green-600"
              />
              <div className="flex justify-between text-[10px] text-brand-charcoal/40 font-bold">
                <span>ZMW 35</span>
                <span>ZMW 60</span>
              </div>
            </div>

            {/* Sorting Controls */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs uppercase tracking-wider font-extrabold text-brand-charcoal/45">Sort By</h4>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full bg-brand-cream border border-brand-charcoal/5 text-brand-charcoal rounded-xl py-2 px-3 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-brand-green-500"
              >
                <option value="default">Default (Menu Order)</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name-asc">Alphabetical (A-Z)</option>
              </select>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-3">
            {sortedProducts.length === 0 ? (
              <div className="bg-white border border-brand-charcoal/5 rounded-2xl p-16 text-center shadow-sm">
                <p className="text-brand-charcoal/60 font-semibold mb-2">No flavors match your criteria.</p>
                <button
                  onClick={() => {
                    setSelectedTag('all');
                    setMaxPrice(60);
                    setSortBy('default');
                  }}
                  className="text-brand-green-600 font-extrabold hover:underline text-sm"
                >
                  Reset all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>

        </div>
        </>
      )}
    </div>
  );
};

export default Shop;
