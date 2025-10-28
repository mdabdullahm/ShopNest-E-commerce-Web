// Import necessary libraries, hooks, components, and data
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { products } from '../data/products';
import StarRating from '../components/StarRating';
import OfferBanner from '../components/OfferBanner';
import { useWishlist } from '../context/WishlistContext.js';
import { useCart } from '../context/CartContext.js';
import { useAuth } from '../context/AuthContext.js';

// The ProductDetailPage component
const ProductDetailPage = () => {
  // Get the product 'id' from the URL parameters
  const { id } = useParams();
  
  // Find the specific product from the data array using the id
  const product = products.find((p) => p.id === parseInt(id));
  
  // Get functions from the Cart, Wishlist, and Auth contexts
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { requireAuth } = useAuth();

  // Handler for adding a product to the cart
  const handleAddToCart = () => {
    // Check if the user is authenticated before performing the action
    requireAuth(() => {
      addToCart(product);
      toast.success(`${product.name} added to cart!`);
    });
  };

  // Handler for adding/removing a product from the wishlist
  const handleToggleWishlist = () => {
    requireAuth(() => {
      toggleWishlist(product);
      // Show a toast notification based on whether the item was added or removed
      toast.success(
        isInWishlist(product.id) 
          ? `${product.name} removed from wishlist!` 
          : `${product.name} added to wishlist!`
      );
    });
  };

  // If the product is not found, display a "Not Found" message
  if (!product) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <h1 className="text-4xl font-bold text-gray-800">Product Not Found</h1>
        <Link to="/products" className="mt-8 inline-block bg-red-500 text-white font-bold py-3 px-8 rounded-lg">
          Back to Shop
        </Link>
      </div>
    );
  }

  // Filter for related products from the same category
  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <>
      <div className="bg-white py-16 lg:py-24">
        <div className="container mx-auto px-4">
          {/* Main product section with a two-column layout */}
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
            
            {/* Left Column: Product Image */}
            <div className="lg:w-1/2 flex justify-center">
              <img src={product.image} alt={product.name} className="w-full h-auto max-h-[500px] object-contain rounded-lg shadow-lg" />
            </div>
            
            {/* Right Column: Product Information */}
            <div className="lg:w-1/2 flex flex-col justify-center">
              <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">{product.category}</span>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 my-3">{product.name}</h1>

              {/* Display star rating if available */}
              {product.rating && (
                <div className="mb-4 flex items-center gap-2">
                  <StarRating rating={product.rating.rate} count={null} />
                  <span className="text-gray-500">({product.rating.count} reviews)</span>
                </div>
              )}

              <p className="text-3xl font-bold text-red-500 mb-6">${product.price.toFixed(2)}</p>
              <p className="text-gray-600 leading-relaxed mb-8">
                This is a high-quality product crafted with the finest materials. It offers great value and is perfect for any occasion. Don't miss out on this amazing item from our collection.
              </p>

              {/* Action buttons */}
              <div className="flex items-center gap-4">
                <button onClick={handleAddToCart} className="bg-gray-800 text-white font-semibold py-3 px-10 rounded-lg hover:bg-indigo-600 transition-colors duration-300">
                  Add to Cart
                </button>
                <button onClick={handleToggleWishlist} className={`p-3 rounded-full border-2 transition-colors ${ isInWishlist(product.id) ? 'bg-red-500 border-red-500 text-white' : 'border-gray-300 text-gray-500 hover:bg-gray-100 hover:text-red-500' }`}>
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 20.364l-7.682-7.682a4.5 4.5 0 010-6.364z"></path></svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <div className="bg-gray-50 py-16 mt-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-8">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map(p => (
                <div key={p.id} className="text-center">
                  <Link to={`/product/${p.id}`}>
                    <img src={p.image} alt={p.name} className="w-full h-48 object-cover rounded-lg mb-2" />
                    <h3 className="font-semibold text-gray-700">{p.name}</h3>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      
      <OfferBanner />
    </>
  );
};

export default ProductDetailPage;