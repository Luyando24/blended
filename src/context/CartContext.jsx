import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext(undefined);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('blendd_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error('Failed to load cart from localStorage', e);
      }
    }
  }, []);

  // Save cart to localStorage when changed
  useEffect(() => {
    localStorage.setItem('blendd_cart', JSON.stringify(cart));
  }, [cart]);

  // Show a toast message helper
  const triggerToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
  };

  const closeToast = () => {
    setToast((prev) => ({ ...prev, show: false }));
  };

  // Add to cart with support for custom choices
  const addToCart = (product, quantity = 1, customizations = {}) => {
    setCart((prevCart) => {
      // Find if we have an item with the same product ID AND identical customizations
      const existingItemIndex = prevCart.findIndex(
        (item) =>
          item.productId === product.id &&
          JSON.stringify(item.customizations) === JSON.stringify(customizations)
      );

      if (existingItemIndex > -1) {
        // Increment quantity of existing item
        const newCart = [...prevCart];
        newCart[existingItemIndex].quantity += quantity;
        triggerToast(`Updated quantity of ${product.name} in cart!`);
        return newCart;
      } else {
        // Create new item
        const newCartItem = {
          id: `${product.id}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          productId: product.id,
          product,
          quantity,
          customizations,
        };
        triggerToast(`Added ${product.name} to cart!`);
        return [...prevCart, newCartItem];
      }
    });
  };

  // Remove item from cart
  const removeFromCart = (cartItemId) => {
    setCart((prevCart) => {
      const item = prevCart.find((i) => i.id === cartItemId);
      if (item) {
        triggerToast(`Removed ${item.product.name} from cart.`, 'info');
      }
      return prevCart.filter((i) => i.id !== cartItemId);
    });
  };

  // Update item quantity
  const updateQuantity = (cartItemId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === cartItemId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  // Clear all items in cart
  const clearCart = () => {
    setCart([]);
    localStorage.removeItem('blendd_cart');
  };

  // Calculate cart totals
  const getSubtotal = () => {
    return cart.reduce((total, item) => {
      let itemPrice = item.product.price;
      // Add prices for customizations
      if (item.customizations.protein) itemPrice += 15.00; // ZMW 15 for protein
      if (item.customizations.honey) itemPrice += 5.00;    // ZMW 5 for honey
      if (item.customizations.chia) itemPrice += 7.00;     // ZMW 7 for chia
      if (item.customizations.milkType === 'oat' || item.customizations.milkType === 'almond') {
        itemPrice += 10.00; // ZMW 10 for alternative milk
      }
      return total + itemPrice * item.quantity;
    }, 0);
  };

  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getSubtotal,
        getCartCount,
        toast,
        triggerToast,
        closeToast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
