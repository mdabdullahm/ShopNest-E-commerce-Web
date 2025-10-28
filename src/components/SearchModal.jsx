// Import necessary libraries and hooks
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion as Motion, AnimatePresence } from 'framer-motion';

/**
 * A full-screen modal component for searching products.
 * It appears as an overlay and allows users to enter a search term.
 *
 * @param {boolean} isOpen - A prop to control whether the modal is visible.
 * @param {function} onClose - A function to call when the modal should be closed.
 */
const SearchModal = ({ isOpen, onClose }) => {
  // State to hold the current value of the search input
  const [searchTerm, setSearchTerm] = useState('');
  // Hook for programmatic navigation
  const navigate = useNavigate();

  // Function to handle the search form submission
  const handleSearch = (e) => {
    e.preventDefault(); // Prevent the default form submission (page reload)
    
    // Proceed only if the search term is not empty
    if (searchTerm.trim()) {
      // Navigate to the products page with the search term as a URL query parameter
      navigate(`/products?q=${searchTerm.trim()}`);
      onClose(); // Close the modal after searching
    }
  };

  return (
    // AnimatePresence allows the modal to animate when it is removed from the DOM
    <AnimatePresence>
      {/* Conditionally render the modal only if `isOpen` is true */}
      {isOpen && (
        // The main modal overlay with a semi-transparent background
        <Motion.div
          className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* This div acts as a clickable background to close the modal */}
          <div className="absolute inset-0" onClick={onClose}></div>
          
          {/* The content of the modal with a spring-like entrance animation */}
          <Motion.div
            className="relative w-full max-w-xl"
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            {/* The search form */}
            <form onSubmit={handleSearch} className="flex items-center gap-2">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search for products..."
                className="w-full px-6 py-4 text-lg text-gray-700 bg-white border-2 border-transparent rounded-full shadow-lg focus:outline-none focus:border-orange-500"
                autoFocus // Automatically focus the input field when the modal opens
              />
              <button type="submit" className="bg-orange-500 text-white p-4 rounded-full shadow-lg hover:bg-orange-600 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              </button>
            </form>
          </Motion.div>
        </Motion.div>
      )}
    </AnimatePresence>
  );
};

// Export the component for use in other parts of the application
export default SearchModal;