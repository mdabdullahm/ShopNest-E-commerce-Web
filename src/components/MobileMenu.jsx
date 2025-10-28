// Import necessary libraries and components
import { NavLink } from 'react-router-dom';
import { motion as Motion, AnimatePresence } from 'framer-motion';

/**
 * A slide-in menu component for mobile devices.
 * It appears from the right side of the screen when activated.
 *
 * @param {boolean} isOpen - Controls the visibility of the menu.
 * @param {function} onClose - A function to call to close the menu.
 */
const MobileMenu = ({ isOpen, onClose }) => {
  // Array of navigation links to be displayed in the menu
  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/products', label: 'Shop' },
    { to: '/all-products', label: 'Products' },
    { to: '/blog', label: 'Blog' },
    { to: '/about', label: 'About Us' },
    { to: '/contact', label: 'Contact' },
  ];

  // Animation variants for the slide-in and slide-out effect
  const menuVariants = {
    hidden: { x: '100%' }, // Start off-screen to the right
    visible: { x: '0%', transition: { type: 'tween', ease: 'easeInOut', duration: 0.4 } }, // Slide in
    exit: { x: '100%', transition: { type: 'tween', ease: 'easeInOut', duration: 0.3 } },   // Slide out
  };

  return (
    // AnimatePresence handles the exit animation when the menu is closed
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Semi-transparent background overlay */}
          <Motion.div
            className="fixed inset-0 bg-black/60 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose} // Close the menu when clicking the overlay
          />
          
          {/* The main navigation menu panel */}
          <Motion.nav
            className="fixed top-0 right-0 h-full w-4/5 max-w-sm bg-white shadow-lg z-50 p-6"
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold">Menu</h3>
              {/* Close button */}
              <button onClick={onClose} className="p-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <ul className="mt-8 flex flex-col space-y-4">
              {/* Map through the links and create a NavLink for each */}
              {navLinks.map(({ to, label }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    onClick={onClose} // Close the menu when a link is clicked
                    // Dynamically apply styles based on whether the link is active
                    className={({ isActive }) =>
                      `block py-1 text-lg font-semibold transition-colors ${
                        isActive ? 'text-indigo-600' : 'text-gray-700 hover:text-indigo-600'
                      }`
                    }
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </Motion.nav>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;