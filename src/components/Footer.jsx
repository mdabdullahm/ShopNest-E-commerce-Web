// Import necessary libraries and components
import React from 'react';
// Note: We are using standard `<a>` tags for footer links, so `Link` from 'react-router-dom' is not needed here.
import { motion as Motion } from 'framer-motion';
import { FaFacebookF, FaTwitter, FaInstagram, FaCcVisa, FaCcMastercard, FaCcPaypal } from 'react-icons/fa';

// The main Footer component for the website
const Footer = () => {
  // Animation variants for the footer to fade in when it scrolls into view
  const footerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  // Animation variants for link hover effects
  const linkVariants = {
    hover: { x: 5, color: '#FFFFFF' } // Move right and turn white on hover
  };

  // Animation variants for social icon hover effects
  const iconVariants = {
    hover: { scale: 1.2, rotate: 10 } // Scale up and rotate on hover
  };

  return (
    <Motion.footer
      className="bg-gray-900 text-gray-300"
      variants={footerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {/* Main content of the footer with a 4-column layout */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Column 1: Branding and short description */}
          <div>
            {/* Using a standard anchor tag for the logo link */}
            <a href="/" className="flex items-center gap-3 mb-4">
              <svg width="36" height="36" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="20" cy="20" r="20" fill="#111827" stroke="#dc2626" strokeWidth="2"/>
                <text x="14" y="29" fontFamily="Arial, sans-serif" fontSize="22" fontWeight="bold" fill="white">S</text>
                <text x="21" y="22" fontFamily="Arial, sans-serif" fontSize="22" fontWeight="bold" fontStyle="italic" fill="#dc2626">N</text>
              </svg>
              <span className="text-2xl font-bold text-white">ShopNest</span>
            </a>
            <p className="text-gray-400 text-sm">Your one-stop shop for everything you need. Quality products, unbeatable prices.</p>
          </div>

          {/* Column 2: Quick navigation links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 tracking-wider">Quick Links</h3>
            <ul className="space-y-3">
              <li><Motion.a href="/" className="text-gray-400 hover:text-white" variants={linkVariants} whileHover="hover">Home</Motion.a></li>
              <li><Motion.a href="/products" className="text-gray-400 hover:text-white" variants={linkVariants} whileHover="hover">Shop</Motion.a></li>
              <li><Motion.a href="/about" className="text-gray-400 hover:text-white" variants={linkVariants} whileHover="hover">About Us</Motion.a></li>
              <li><Motion.a href="/contact" className="text-gray-400 hover:text-white" variants={linkVariants} whileHover="hover">Contact</Motion.a></li>
            </ul>
          </div>

          {/* Column 3: Support and legal links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 tracking-wider">Support</h3>
            <ul className="space-y-3">
              <li><Motion.a href="/faq" className="text-gray-400 hover:text-white" variants={linkVariants} whileHover="hover">FAQ</Motion.a></li>
              <li><Motion.a href="/shipping" className="text-gray-400 hover:text-white" variants={linkVariants} whileHover="hover">Shipping & Returns</Motion.a></li>
              <li><Motion.a href="/privacy" className="text-gray-400 hover:text-white" variants={linkVariants} whileHover="hover">Privacy Policy</Motion.a></li>
            </ul>
          </div>

          {/* Column 4: Social media links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 tracking-wider">Follow Us</h3>
            <div className="flex space-x-4 text-2xl">
              <Motion.a href="#" className="text-gray-400 hover:text-white" variants={iconVariants} whileHover="hover"><FaFacebookF /></Motion.a>
              <Motion.a href="#" className="text-gray-400 hover:text-white" variants={iconVariants} whileHover="hover"><FaTwitter /></Motion.a>
              <Motion.a href="#" className="text-gray-400 hover:text-white" variants={iconVariants} whileHover="hover"><FaInstagram /></Motion.a>
            </div>
          </div>

        </div>
      </div>
      
      {/* Bottom bar of the footer */}
      <div className="border-t border-gray-700 mt-8">
        <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center text-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">&copy; {new Date().getFullYear()} ShopNest. All Rights Reserved.</p>
          {/* Accepted payment method icons */}
          <div className="flex items-center space-x-4 text-3xl text-gray-400">
            <FaCcVisa />
            <FaCcMastercard />
            <FaCcPaypal />
          </div>
        </div>
      </div>
    </Motion.footer>
  );
};

export default Footer;