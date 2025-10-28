// Import necessary hooks from React and the AuthContext
import React, { useState, useEffect } from 'react';
import { AuthContext } from './AuthContext';

// The AuthProvider component manages the global state for user authentication.
const AuthProvider = ({ children }) => {
  // Initialize user state by loading from localStorage, defaulting to `null` if not found.
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user')) || null);
  
  // State to control the visibility of the "please login" modal.
  const [isLoginPromptOpen, setIsLoginPromptOpen] = useState(false);

  // This effect syncs the `user` state with localStorage whenever it changes.
  useEffect(() => {
    if (user) {
      // If user exists, save it to localStorage.
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      // If user is null (logged out), remove it from localStorage.
      localStorage.removeItem('user');
    }
  }, [user]);

  // Function to set the user state upon successful login.
  const login = (userData) => setUser(userData);

  // Function to clear the user state upon logout.
  const logout = () => setUser(null);

  // A helper function to protect actions that require a logged-in user.
  const requireAuth = (callback) => {
    if (user) {
      // If the user is logged in, execute the callback function (e.g., addToCart).
      callback();
    } else {
      // If not logged in, open the login prompt modal.
      setIsLoginPromptOpen(true);
    }
  };

  // The value object provided to all consumers of this context.
  const providerValue = { 
    user, 
    isAuthenticated: !!user, // A boolean to easily check if the user is logged in
    login, 
    logout, 
    isLoginPromptOpen, 
    openLoginPrompt: () => setIsLoginPromptOpen(true), 
    closeLoginPrompt: () => setIsLoginPromptOpen(false), 
    requireAuth 
  };

  // The Provider component makes the auth state and functions available to all children.
  return (
    <AuthContext.Provider value={providerValue}>
      {children}
    </AuthContext.Provider>
  );
};

// Export the provider as the default export
export default AuthProvider;