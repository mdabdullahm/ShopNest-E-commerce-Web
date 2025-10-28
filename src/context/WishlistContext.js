// Import necessary hooks from React
import { createContext, useContext } from 'react';

// Create a context object for the wishlist.
// This will be used by the Provider to pass down state and by the hook to access it.
// Exporting it allows other files (like the Provider) to use it.
export const WishlistContext = createContext(null);

/**
 * Custom hook `useWishlist`
 * 
 * This hook simplifies accessing the WishlistContext value.
 * It provides a clean way to get wishlist state and functions.
 * It also includes an error check to ensure it's used correctly within a WishlistProvider.
 */
export const useWishlist = () => {
  // Access the context value
  const context = useContext(WishlistContext);
  
  // If the hook is used outside of its provider, throw an error
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  
  // Return the context value (state and functions)
  return context;
};