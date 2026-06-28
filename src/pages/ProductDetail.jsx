import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { mockApi } from '../api/mockApi';
import { useCart } from '../context/CartContext';
import LoadingSpinner from '../components/LoadingSpinner';
import QuantitySelector from '../components/QuantitySelector';
import Button from '../components/Button';
import ProductCard from '../components/ProductCard';
import { ArrowLeft, Plus, Check } from 'lucide-react';

const ProductDetail = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState(null);

  // Customization Options States
  const [customizations, setCustomizations] = useState({
    protein: false,
    honey: false,
    chia: false,
    milkType: 'whole', // 'whole', 'oat', 'almond'
  });

  useEffect(() => {
    setLoading(true);
    setError(null);
    setQuantity(1);
    setCustomizations({
      protein: false,
      honey: false,
      chia: false,
      milkType: 'whole',
    });

    // Fetch product
    mockApi.getProduct(productId)
      .then((data) => {
        setProduct(data);
        
        // Fetch related products
        mockApi.getProducts().then((all) => {
          setRelatedProducts(all.filter((p) => p.id !== data.id && p.in_stock).slice(0, 3));
        });
        
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [productId]);

  if (loading) {
    return (
      <div className="py-24">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <p className="text-red-500 font-bold mb-4">{error || "Product not found"}</p>
        <Link to="/shop" className="text-brand-green-600 font-extrabold hover:underline">
          Back to Shop
        </Link>
      </div>
    );
  }

  // Calculate dynamic price based on customizations
  let currentPrice = product.price;
  if (customizations.protein) currentPrice += 15.00;
  if (customizations.honey) currentPrice += 5.00;
  if (customizations.chia) currentPrice += 7.00;
  if (customizations.milkType === 'oat' || customizations.milkType === 'almond') currentPrice += 10.00;

  const handleAddToCart = () => {
    if (product.in_stock) {
      addToCart(product, quantity, customizations);
    }
  };

  const toggleCustomization = (key) => {
    setCustomizations((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleMilkChange = (type) => {
    setCustomizations((prev) => ({
      ...prev,
      milkType: type,
    }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in text-left">
      {/* Back button */}
      <Link to="/shop" className="inline-flex items-center gap-2 text-sm font-bold text-brand-charcoal/60 hover:text-brand-green-600 transition-colors mb-8">
        <ArrowLeft className="h-4 w-4" /> Back to Shop
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column - Product Image */}
        <div className="lg:col-span-6">
          <div className="bg-brand-yellow-50/50 aspect-square rounded-3xl overflow-hidden border border-brand-charcoal/5 relative shadow-sm">
            <img
              src={product.image_url}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {!product.in_stock && (
              <div className="absolute inset-0 bg-brand-charcoal/40 backdrop-blur-[2px] flex items-center justify-center">
                <span className="bg-red-600 text-white text-sm font-black px-4 py-2 rounded-full uppercase tracking-wider shadow-lg">
                  Out of Stock
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Product details & customizations */}
        <div className="lg:col-span-6 space-y-6">
          {/* Header & Tags */}
          <div className="space-y-2">
            <div className="flex gap-2">
              {product.dietary_tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-brand-green-50 border border-brand-green-100 text-brand-green-700 text-xs font-bold px-2.5 py-0.5 rounded-full capitalize"
                >
                  {tag.replace('-', ' ')}
                </span>
              ))}
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-charcoal">
              {product.name}
            </h1>
            <p className="text-2xl font-black text-brand-green-600">
              ZMW {currentPrice.toFixed(2)}
            </p>
          </div>

          <p className="text-sm text-brand-charcoal/70 leading-relaxed">
            {product.full_description}
          </p>

          <hr className="border-brand-charcoal/10" />

          {/* CUSTOMIZATIONS ("Allow customers to choose favors/options") */}
          {product.in_stock && (
            <div className="space-y-5">
              <h3 className="font-extrabold text-brand-charcoal text-base">Customize Your Blend</h3>
              
              {/* Milk Base Choice */}
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-wider font-extrabold text-brand-charcoal/45 block">
                  Select Milk Base
                </span>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'whole', label: 'Whole Milk', cost: 'Free' },
                    { id: 'oat', label: 'Oat Milk', cost: '+K10' },
                    { id: 'almond', label: 'Almond Milk', cost: '+K10' }
                  ].map((milk) => (
                    <button
                      key={milk.id}
                      onClick={() => handleMilkChange(milk.id)}
                      className={`p-3 rounded-xl border text-xs font-bold text-center transition-all ${
                        customizations.milkType === milk.id
                          ? 'border-brand-green-600 bg-brand-green-50 text-brand-green-700 font-extrabold'
                          : 'border-brand-charcoal/15 bg-white text-brand-charcoal hover:bg-brand-cream/50'
                      }`}
                    >
                      <span className="block">{milk.label}</span>
                      <span className="block text-[10px] text-brand-charcoal/50 mt-1">{milk.cost}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Add-ons */}
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-wider font-extrabold text-brand-charcoal/45 block">
                  Boosters & Sweeteners
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { key: 'protein', label: 'Extra Protein', cost: '+ZMW 15.00' },
                    { key: 'honey', label: 'Extra Honey', cost: '+ZMW 5.00' },
                    { key: 'chia', label: 'Chia Seeds', cost: '+ZMW 7.00' }
                  ].map((addOn) => (
                    <button
                      key={addOn.key}
                      onClick={() => toggleCustomization(addOn.key)}
                      className={`p-3 rounded-xl border text-xs font-bold text-left flex justify-between items-center transition-all ${
                        customizations[addOn.key]
                          ? 'border-brand-green-600 bg-brand-green-50 text-brand-green-700'
                          : 'border-brand-charcoal/15 bg-white text-brand-charcoal hover:bg-brand-cream/50'
                      }`}
                    >
                      <div>
                        <span className="block">{addOn.label}</span>
                        <span className="block text-[10px] text-brand-charcoal/50 mt-1">{addOn.cost}</span>
                      </div>
                      <div className={`h-5 w-5 rounded-full flex items-center justify-center border transition-all ${
                        customizations[addOn.key]
                          ? 'bg-brand-green-600 border-brand-green-600 text-white'
                          : 'border-brand-charcoal/30 text-transparent'
                      }`}>
                        <Check className="h-3 w-3" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Ingredients & Nutritional Information Tab */}
          <div className="bg-white border border-brand-charcoal/5 rounded-2xl p-5 space-y-4">
            <div>
              <h4 className="text-xs uppercase tracking-wider font-extrabold text-brand-charcoal/45 mb-2">Ingredients</h4>
              <p className="text-xs text-brand-charcoal/70 leading-relaxed font-medium">
                {product.ingredients.join(", ")}
              </p>
            </div>
            <div className="border-t border-brand-charcoal/5 pt-3">
              <h4 className="text-xs uppercase tracking-wider font-extrabold text-brand-charcoal/45 mb-2">Nutritional Info (12oz serving)</h4>
              <div className="grid grid-cols-4 gap-2 text-center text-xs font-bold">
                <div className="bg-brand-cream p-2 rounded-xl">
                  <span className="block text-[10px] text-brand-charcoal/50 uppercase">Calories</span>
                  <span className="text-brand-charcoal mt-1 block">{product.nutritional_info.calories}</span>
                </div>
                <div className="bg-brand-cream p-2 rounded-xl">
                  <span className="block text-[10px] text-brand-charcoal/50 uppercase">Protein</span>
                  <span className="text-brand-charcoal mt-1 block">{product.nutritional_info.protein}</span>
                </div>
                <div className="bg-brand-cream p-2 rounded-xl">
                  <span className="block text-[10px] text-brand-charcoal/50 uppercase">Carbs</span>
                  <span className="text-brand-charcoal mt-1 block">{product.nutritional_info.carbs}</span>
                </div>
                <div className="bg-brand-cream p-2 rounded-xl">
                  <span className="block text-[10px] text-brand-charcoal/50 uppercase">Fat</span>
                  <span className="text-brand-charcoal mt-1 block">{product.nutritional_info.fat}</span>
                </div>
              </div>
            </div>
          </div>

          <hr className="border-brand-charcoal/10" />

          {/* Add to Cart Actions */}
          {product.in_stock ? (
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <div className="w-full sm:w-auto flex justify-center">
                <QuantitySelector
                  quantity={quantity}
                  onIncrease={() => setQuantity(quantity + 1)}
                  onDecrease={() => setQuantity(Math.max(1, quantity - 1))}
                  size="lg"
                />
              </div>
              <Button
                variant="secondary"
                onClick={handleAddToCart}
                className="w-full py-4 text-base"
              >
                Add to Cart • ZMW {(currentPrice * quantity).toFixed(2)}
              </Button>
            </div>
          ) : (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-center">
              <p className="text-xs text-red-700 font-bold">
                This flavor is currently out of stock as we wait for fresh farm harvests.
              </p>
            </div>
          )}

        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-20 pt-10 border-t border-brand-charcoal/5">
          <h2 className="text-2xl font-extrabold text-brand-charcoal mb-8">Related Flavors</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

    </div>
  );
};

export default ProductDetail;
