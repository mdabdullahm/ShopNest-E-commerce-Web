// Import necessary libraries and components
import React from 'react';
import { Outlet } from 'react-router-dom'; // Renders the matched child route component
import { Toaster } from 'react-hot-toast'; // Component to display toast notifications

// Import all context providers to make global state available to the entire app
import AuthProvider from '../context/AuthProvider';
import CartProvider from '../context/CartProvider';
import WishlistProvider from '../context/WishlistProvider';

// Import the main layout components that appear on every page
import Header from '../components/Header';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import LoginPromptModal from '../components/LoginPromptModal';

// The MainLayout component serves as the primary structure for all pages.
// It includes the header, footer, and a placeholder for page-specific content.
const MainLayout = () => {
  return (
    // Wrap the entire application with Context Providers to provide global state.
    // This allows any child component to access auth, cart, and wishlist data.
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          {/* The Toaster component is placed here to be accessible from anywhere in the app */}
          <Toaster position="top-center" reverseOrder={false} />
          
          {/* This main div creates a full-height layout with a sticky footer */}
          <div className="flex flex-col min-h-screen bg-gray-50">
            {/* The site-wide header component */}
            <Header />

            {/* The main content area that expands to fill available space */}
            <main className="flex-grow">
              {/* `Outlet` is a placeholder from React Router where child routes (pages) will be rendered */}
              <Outlet />
            </main>

            {/* The site-wide footer component */}
            <Footer />
            
            {/* A utility component to scroll to the top of the page when navigating */}
            <ScrollToTop />
          </div>
          
          {/* The login prompt modal, which can be triggered from anywhere in the app */}
          <LoginPromptModal />
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  );
};

// Export the MainLayout component for use in the router configuration (App.jsx)
export default MainLayout;