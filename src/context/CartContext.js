// Import necessary hooks from React
import { createContext, useContext } from 'react';

// Create a context object for the cart. This will be shared across components.
export const CartContext = createContext(null);

/**
 * Custom hook `useCart`
 * 
 * A helper hook to simplify accessing the CartContext.
 * It also includes an error check to ensure it's used within a CartProvider.
 */
export const useCart = () => {
  // Access the context value
  const context = useContext(CartContext);
  
  // If the hook is used outside of its provider, throw a helpful error
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  
  // Return the context value (which includes state and functions)
  return context;
};