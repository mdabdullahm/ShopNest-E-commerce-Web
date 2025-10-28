// Import the `useContext` hook from React and the `CartContext`
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

/**
 * Custom hook `useCart`
 * 
 * This is a helper hook that simplifies the process of accessing the CartContext.
 * It provides a clean way to get the cart state and functions (`cartItems`, `addToCart`, etc.)
 * in any component that needs them.
 * 
 * It also includes an error check to ensure it's used within a `CartProvider`.
 */
export const useCart = () => {
  // Use the `useContext` hook to get the current value of CartContext
  const context = useContext(CartContext);

  // If the context is `undefined`, it means the hook is being used outside
  // of a CartProvider. Throw an error to alert the developer.
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }

  // If the context exists, return it
  return context;
};