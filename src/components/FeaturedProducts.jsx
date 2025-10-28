// Import necessary libraries and components
import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from './ProductCard';
import { products } from '../data/products';

// Child component for the shopper image on the left
const ShopperImage = () => (
  <img 
    src="https://i.ibb.co/0RzQ6Ltp/premium-photo-1683121271931-669e09a55414.jpg"
    alt="Shopper"
    className="h-48 w-auto -scale-x-100 drop-shadow-lg"
  />
);

// Child component for the main section title in the center
const SectionTitle = () => (
  <div className="text-center">
    <h2 className="text-4xl font-bold text-gray-800">Our Popular Products</h2>
    <p className="text-gray-500 mt-2">A selection from our best categories</p>
    <div className="flex justify-center mt-4">
      <dotlottie-wc
        src="https://lottie.host/642b46f1-e088-4f6e-9f2d-b3a488b02979/7pT9GO8Rgm.lottie"
        style={{ width: '220px', height: '220px' }}
        autoplay
        loop
      ></dotlottie-wc>
    </div>
  </div>
);

// Child component for the delivery animation on the right
const DeliveryAnimation = () => (
  <dotlottie-wc
    src="https://lottie.host/abb74364-ec97-4a27-b655-c6237587937c/bknMijA87G.lottie"
    style={{ width: '500px', height: '300px' }} 
    autoplay
    loop
  ></dotlottie-wc>
);

// Child component for the "Show All" button
const ShowAllButton = ({ className = '' }) => (
  <Link 
    to="/products" 
    className={`group inline-flex items-center justify-center bg-gray-800 text-white font-semibold py-3 px-6 rounded-full shadow-md hover:bg-indigo-600 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg ${className}`}
  >
    Show All
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 transition-transform duration-300 group-hover:translate-x-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  </Link>
);


// The main FeaturedProducts section component
const FeaturedProducts = () => {
  // Logic to get one product from each unique category to feature
  const getFeaturedProducts = () => {
    const featured = [];
    const categories = new Set();
    products.forEach(product => {
      if (!categories.has(product.category)) {
        categories.add(product.category);
        featured.push(product);
      }
    });
    return featured;
  };

  const featuredProducts = getFeaturedProducts();

  return (
    <section className="bg-white py-6">
      <div className="container mx-auto px-4">
        
        {/* Header of the section with a three-column layout for desktop */}
        <div className="flex justify-between items-center mb-10">
          {/* Left column (visible on large screens) */}
          <div className="hidden lg:flex w-1/4 justify-start">
            <ShopperImage />
          </div>

          {/* Center column */}
          <div className="w-full lg:w-1/2">
            <SectionTitle />
          </div>

          {/* Right column (visible on large screens) */}
          <div className="hidden lg:flex w-1/4 justify-end">
            <div className="flex flex-col items-center">
              <DeliveryAnimation />
              <ShowAllButton className="-mt-8" />
            </div>
          </div>
        </div>
        
        {/* "Show All" button for mobile and tablet screens */}
        <div className="text-center lg:hidden mb-10">
           <ShowAllButton />
        </div>

        {/* Grid of featured product cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-7">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;