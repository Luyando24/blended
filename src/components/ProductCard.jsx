import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (product.in_stock) {
      // Add with default customizations (empty object)
      addToCart(product, 1, {});
    }
  };

  return (
    <div className="group relative bg-white border border-brand-charcoal/5 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between h-full">
      
      {/* Product Image & Tags */}
      <Link to={`/shop/${product.slug}`} className="block relative overflow-hidden bg-brand-yellow-50/50 aspect-square">
        <img
          src={product.image_url}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        
        {/* Out of Stock Overlay */}
        {!product.in_stock && (
          <div className="absolute inset-0 bg-brand-charcoal/40 backdrop-blur-[2px] flex items-center justify-center">
            <span className="bg-red-600 text-white text-xs font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-md animate-fade-in">
              Out of Stock
            </span>
          </div>
        )}

        {/* Dietary Tags Overlay */}
        {product.in_stock && product.dietary_tags && (
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 max-w-[80%]">
            {product.dietary_tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="bg-brand-cream border border-brand-charcoal/10 text-brand-charcoal text-[10px] font-bold px-2 py-0.5 rounded-full capitalize shadow-sm"
              >
                {tag.replace('-', ' ')}
              </span>
            ))}
          </div>
        )}
      </Link>

      {/* Product Info */}
      <div className="p-5 flex-grow flex flex-col justify-between">
        <div>
          <Link to={`/shop/${product.slug}`}>
            <h3 className="text-lg font-bold text-brand-charcoal hover:text-brand-green-600 transition-colors line-clamp-1 mb-1">
              {product.name}
            </h3>
          </Link>
          <p className="text-xs text-brand-charcoal/60 line-clamp-2 mb-4 leading-relaxed">
            {product.short_description}
          </p>
        </div>

        <div className="flex items-center justify-between mt-auto pt-2">
          {/* Price */}
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-wider font-semibold text-brand-charcoal/45">Price</span>
            <span className="text-lg font-extrabold text-brand-charcoal">
              ZMW {product.price.toFixed(2)}
            </span>
          </div>

          {/* Quick Add to Cart or View Detail */}
          {product.in_stock ? (
            <button
              onClick={handleQuickAdd}
              className="bg-brand-yellow-400 hover:bg-brand-charcoal hover:text-white text-brand-charcoal p-3 rounded-xl transition-all duration-300 shadow-sm hover:shadow-md flex items-center justify-center focus:outline-none"
              aria-label={`Add ${product.name} to cart`}
            >
              <ShoppingBag className="h-4.5 w-4.5" />
            </button>
          ) : (
            <Link
              to={`/shop/${product.slug}`}
              className="border border-brand-charcoal/20 hover:border-brand-charcoal text-brand-charcoal p-3 rounded-xl transition-all duration-300 flex items-center justify-center"
              aria-label={`View details of ${product.name}`}
            >
              <ArrowRight className="h-4.5 w-4.5" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
