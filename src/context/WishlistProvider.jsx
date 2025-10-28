// Import necessary hooks from React and the WishlistContext
import React, { useState, useEffect } from 'react';
import { WishlistContext } from './WishlistContext';

// The WishlistProvider component manages the global state for the wishlist.
const WishlistProvider = ({ children }) => {
  // Initialize state by trying to load saved wishlist items from localStorage.
  // If no saved data is found, it defaults to an empty array.
  const [wishlistItems, setWishlistItems] = useState(() => JSON.parse(localStorage.getItem('wishlistItems')) || []);

  // This effect runs whenever the `wishlistItems` state changes.
  // It saves the current state to localStorage, ensuring data persistence across sessions.
  useEffect(() => {
    localStorage.setItem('wishlistItems', JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  // Function to add or remove a product from the wishlist.
  const toggleWishlist = (product) => {
    setWishlistItems(prevItems => {
      // Check if the product already exists in the wishlist
      const exists = prevItems.some(item => item.id === product.id);
      
      if (exists) {
        // If it exists, remove it by filtering the array
        return prevItems.filter(item => item.id !== product.id);
      } else {
        // If it doesn't exist, add it to the end of the array
        return [...prevItems, product];
      }
    });
  };
  
  // A helper function to check if a specific product (by its ID) is in the wishlist.
  // This is useful for styling buttons (e.g., the heart icon).
  const isInWishlist = (productId) => wishlistItems.some(item => item.id === productId);

  // The value object contains the state and functions that will be provided to child components.
  const providerValue = { 
    wishlistItems, 
    toggleWishlist, 
    isInWishlist 
  };

  // The Provider component makes the `providerValue` available to any nested components
  // that use the `useWishlist` hook.
  return (
    <WishlistContext.Provider value={providerValue}>
      {children}
    </WishlistContext.Provider>
  );
};

// Export the provider as the default export
export default WishlistProvider;