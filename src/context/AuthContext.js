// Import necessary hooks from React
import { createContext, useContext } from 'react';

// Create a context object for authentication.
// This will be used by the AuthProvider to supply the auth state,
// and by the useAuth hook to consume it.
export const AuthContext = createContext(null);

/**
 * Custom hook `useAuth`
 * 
 * This is a helper hook that simplifies the process of accessing the AuthContext.
 * It provides a clean way to get the auth state and functions (like `user`, `login`, `logout`).
 * 
 * It also includes an error check to ensure it is always used within an AuthProvider component.
 */
export const useAuth = () => {
  // Use React's useContext hook to get the value from AuthContext
  const context = useContext(AuthContext);
  
  // If the context is `undefined`, it means this hook was called outside of an AuthProvider.
  // We throw an error to alert the developer to this mistake.
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthAuthProvider');
  }
  
  // If context exists, return its value
  return context;
};