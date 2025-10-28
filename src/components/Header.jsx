// Import necessary libraries, hooks, and components
import React, { useState } from 'react';
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import SearchModal from './SearchModal';
import MobileMenu from './MobileMenu'; 
import { useCart } from '../context/CartContext.js';
import { useWishlist } from '../context/WishlistContext.js';
import { useAuth } from '../context/AuthContext.js';

// The main Header component
const Header = () => {
  // Get state and functions from custom hooks
  const { cartItems } = useCart();
  const { wishlistItems } = useWishlist();
  const { isAuthenticated, logout, user } = useAuth();
  
  // Local state for controlling modals
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false); 
  
  // Hooks from React Router
  const navigate = useNavigate();
  const location = useLocation();

  // Handler for user logout
  const handleLogout = () => {
    logout();
    toast.success('Logged Out Successfully!');
    navigate('/');
  };

  // Calculate total number of items in the cart
  const totalCartItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Function to apply active styles to the "Shop" NavLink
  const shopLinkStyles = ({ isActive }) => {
    const isProductDetailPage = location.pathname.startsWith('/product/');
    return `transition-colors hover:text-indigo-600 ${ (isActive || isProductDetailPage) ? 'text-indigo-600 font-bold' : 'text-gray-600' }`;
  };
  
  // Function to apply active styles to other NavLinks
  const navLinkStyles = ({ isActive }) => {
    return `transition-colors hover:text-indigo-600 ${ isActive ? 'text-indigo-600 font-bold' : 'text-gray-600' }`;
  };

  return (
    <>
      {/* The main header element */}
      <header className="sticky top-0 z-30 bg-gradient-to-r from-red-100 to-cyan-300 shadow-lg">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          {/* Logo and site name link */}
          <NavLink to="/" className="flex items-center gap-3">
            <svg width="36" height="36" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ filter: 'drop-shadow(2px 2px 2px rgba(0, 0, 0, 0.2))' }}><circle cx="20" cy="20" r="20" fill="#1f2937"/><text x="14" y="29" fontFamily="Arial, sans-serif" fontSize="22" fontWeight="bold" fill="white">S</text><text x="21" y="22" fontFamily="Arial, sans-serif" fontSize="22" fontWeight="bold" fontStyle="italic" fill="#dc2626">N</text></svg>
            <span className="text-2xl font-bold text-gray-800 text-shadow-md">ShopNest</span>
          </NavLink>
          
          {/* Desktop navigation menu */}
          <nav className="hidden md:flex space-x-6">
            <NavLink to="/" className={navLinkStyles} end>Home</NavLink>
            <NavLink to="/products" className={shopLinkStyles}>Shop</NavLink>
            <NavLink to="/all-products" className={navLinkStyles}>Products</NavLink>
            <NavLink to="/blog" className={navLinkStyles}>Blog</NavLink>
            <NavLink to="/about" className={navLinkStyles}>About Us</NavLink>
            <NavLink to="/contact" className={navLinkStyles}>Contact</NavLink>
          </nav>
          
          {/* Action icons and auth buttons */}
          <div className="flex items-center space-x-4">
            <button onClick={() => setIsSearchOpen(true)} className="text-gray-600 hover:text-indigo-600"><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg></button>
            <NavLink to="/cart" className="text-gray-600 hover:text-indigo-600 relative"><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>{totalCartItems > 0 && (<span className="absolute -top-2 -right-2 bg-indigo-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">{totalCartItems}</span>)}</NavLink>
            <NavLink to="/wishlist" className="text-gray-600 hover:text-indigo-600 relative"><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 20.364l-7.682-7.682a4.5 4.5 0 010-6.364z" /></svg>{wishlistItems.length > 0 && (<span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">{wishlistItems.length}</span>)}</NavLink>
            
            {/* Conditional rendering for Login/Signup vs. Logout */}
            <div className="hidden md:flex items-center gap-2">
              {isAuthenticated ? (
                <div className="flex items-center gap-4">
                  <span className="text-sm font-semibold text-gray-700 hidden sm:block">Welcome, {user.name}</span>
                  <button onClick={handleLogout} className="bg-red-500 text-white text-sm font-bold py-2 px-4 rounded-full hover:bg-red-600 transition-colors shadow">Logout</button>
                </div>
              ) : (
                <>
                  <Link to="/login" className="text-gray-700 font-semibold py-2 px-4 rounded-full hover:bg-gray-800 hover:text-white transition-colors">Login</Link>
                  <Link to="/signup" className="bg-gray-800 text-white font-semibold py-2 px-4 rounded-full hover:bg-indigo-600 transition-colors shadow">Sign Up</Link>
                </>
              )}
            </div>
            
            {/* Hamburger menu button for mobile */}
            <button onClick={() => setIsMobileMenuOpen(true)} className="md:hidden text-gray-600 hover:text-indigo-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" /></svg>
            </button>
          </div>
        </div>
      </header>
      
      {/* Modals are rendered here but are invisible until their `isOpen` prop is true */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
    </>
  );
};

export default Header;