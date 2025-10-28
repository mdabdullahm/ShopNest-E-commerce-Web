// Import necessary libraries and components
import React from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext.js'; // Custom hook to access wishlist state
import ProductCard from '../components/ProductCard'; // Reusable component to display a product

// The WishlistPage component
const WishlistPage = () => {
  // Get the list of items from the wishlist context
  const { wishlistItems } = useWishlist();

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">My Wishlist</h1>

        {/* Conditionally render content based on whether the wishlist is empty */}
        {wishlistItems.length === 0 ? (
          // Display this message if the wishlist is empty
          <div className="text-center py-16 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-gray-700">Your wishlist is empty.</h2>
            <p className="mt-2 text-gray-500">Add your favorite products to your wishlist to see them here.</p>
            <Link to="/products" className="mt-6 inline-block bg-orange-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-orange-600 transition-colors">
              Explore Products
            </Link>
          </div>
        ) : (
          // Display the grid of wishlisted products if not empty
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {wishlistItems.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Export the component for use in other parts of the application
export default WishlistPage;