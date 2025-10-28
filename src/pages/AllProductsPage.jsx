// Import necessary libraries, hooks, and components
import React, { useState, useEffect } from 'react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import Testimonials from '../components/Testimonials';
import ShareSocial from '../components/ShareSocial';

// The AllProductsPage component
const AllProductsPage = () => {
  // Create a unique list of all categories from the products data
  const allCategories = [...new Set(products.map(p => p.category))];
  
  // State to keep track of the currently selected category
  const [activeCategory, setActiveCategory] = useState(allCategories[0]);
  
  // State to hold the products that match the selected category
  const [filteredProducts, setFilteredProducts] = useState([]);

  // This effect runs whenever the activeCategory changes
  useEffect(() => {
    // Filter the products based on the selected category
    const newProducts = products.filter(p => p.category === activeCategory);
    setFilteredProducts(newProducts);
  }, [activeCategory]); // Rerun the effect when activeCategory is updated

  return (
    <div className="bg-white">
      
      {/* Hero banner section */}
      <section className="relative h-96 flex items-center justify-center text-center">
        <img src="https://i.ibb.co.com/BHZstCj8/istockphoto-694044976-612x612.webp" alt="Diverse products showcase" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative z-10 p-4 text-white">
          <h1 className="text-5xl md:text-6xl font-extrabold drop-shadow-lg">Discover Our Products</h1>
          <p className="mt-4 text-lg text-gray-200 max-w-2xl mx-auto">From everyday essentials to unique finds, explore our curated collection designed for you.</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        {/* Category filter buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {allCategories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-gray-800 text-white shadow-md'
                  : 'bg-white text-gray-700 hover:bg-gray-200 border'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Title showing the current active category */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800">Shop by Category: <span className="text-orange-500">{activeCategory}</span></h2>
        </div>

        {/* Grid of filtered products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
      
      {/* Product Description Section */}
      <section className="bg-gradient-to-r from-cyan-100 to-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800">Quality You Can Trust</h2>
          <p className="mt-4 text-gray-600 max-w-3xl mx-auto leading-relaxed">
            At ShopNest, we believe in offering only the best. Every product in our collection is carefully selected and tested to meet our high standards of quality, durability, and style. You can shop with confidence knowing you're getting a product that will last.
          </p>
        </div>
      </section>

      {/* Reusable Testimonials section */}
      <Testimonials />

      {/* Reusable Social Share section */}
      <ShareSocial />
    </div>
  );
};

export default AllProductsPage;