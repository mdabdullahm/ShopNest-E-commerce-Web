// Import necessary hooks from React and the CartContext
import React, { useState, useEffect } from 'react';
import { CartContext } from './CartContext';

// The CartProvider component manages the global state for the shopping cart.
const CartProvider = ({ children }) => {
  // Initialize state from localStorage to persist cart data, or start with an empty array.
  const [cartItems, setCartItems] = useState(() => JSON.parse(localStorage.getItem('cartItems')) || []);

  // Effect to save cartItems to localStorage whenever they change.
  useEffect(() => { 
    localStorage.setItem('cartItems', JSON.stringify(cartItems)); 
  }, [cartItems]);

  // Function to add a product to the cart.
  // If the product already exists, it increases the quantity. Otherwise, it adds the new product.
  const addToCart = (product) => { 
    setCartItems(prev => { 
      const exist = prev.find(i => i.id === product.id); 
      if (exist) {
        return prev.map(i => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i); 
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };
  
  // Function to completely remove a product from the cart by its ID.
  const removeFromCart = (id) => { 
    setCartItems(prev => prev.filter(i => i.id !== id));
  };
  
  // Function to update the quantity of a specific product in the cart.
  // If the quantity is less than 1, the product is removed.
  const updateQuantity = (id, qty) => { 
    if (qty < 1) {
      removeFromCart(id); 
    } else {
      setCartItems(prev => prev.map(i => i.id === id ? { ...i, quantity: qty } : i));
    }
  };

  // The value object provided to consumers of the context.
  const providerValue = { 
    cartItems, 
    addToCart, 
    removeFromCart, 
    updateQuantity 
  };

  // The Provider component that makes the cart state and functions available to its children.
  return (
    <CartContext.Provider value={providerValue}>
      {children}
    </CartContext.Provider>
  );
};

// Export the provider as the default export
export default CartProvider;