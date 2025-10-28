// Import necessary libraries and hooks
import React, { useState, useEffect } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';

/**
 * A "Scroll to Top" button that appears when the user scrolls down the page.
 * Clicking the button smoothly scrolls the page back to the top.
 */
const ScrollToTop = () => {
  // State to control the visibility of the button
  const [isVisible, setIsVisible] = useState(false);

  // Function to check the scroll position and toggle the button's visibility
  const toggleVisibility = () => {
    // If the user has scrolled more than 300 pixels down, show the button
    if (window.pageYOffset > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  // Function to smoothly scroll the window to the top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth', // This enables the smooth scrolling animation
    });
  };

  // Set up and clean up the scroll event listener
  useEffect(() => {
    // Add the scroll event listener when the component mounts
    window.addEventListener('scroll', toggleVisibility);
    
    // Clean up by removing the event listener when the component unmounts
    // This prevents memory leaks
    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []); // The empty dependency array ensures this effect runs only once

  return (
    // AnimatePresence handles the enter and exit animations of the button
    <AnimatePresence>
      {/* Conditionally render the button only if `isVisible` is true */}
      {isVisible && (
        <Motion.button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-gradient-to-r from-teal-100 to-fuchsia-100 rounded-full shadow-lg flex items-center justify-center focus:outline-none"
          // Animation properties for appearing, disappearing, and interacting
          initial={{ opacity: 0, scale: 0.5 }} // Initial state (invisible and small)
          animate={{ opacity: 1, scale: 1 }}   // Animate to (visible and normal size)
          exit={{ opacity: 0, scale: 0.5 }}    // Animate out (invisible and small)
          transition={{ duration: 0.3 }}
          whileHover={{ scale: 1.15 }}         // Scale up on hover
          whileTap={{ scale: 0.9 }}            // Scale down on click/tap
        >
          {/* Lottie animation inside the button */}
          <dotlottie-wc
            src="https://lottie.host/f40e6f3b-22d3-4ac3-802d-0334a08aeb8f/SRVymEgSsx.lottie"
            style={{ 
              width: '45px',  
              height: '45px'
            }}
            autoplay
            loop
          ></dotlottie-wc>
        </Motion.button>
      )}
    </AnimatePresence>
  );
};

// Export the component for use in other parts of the application
export default ScrollToTop;