// Import necessary libraries, hooks, and components
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion as Motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

// Import Swiper's CSS for styling
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// Import data and components
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import OfferBanner from '../components/OfferBanner';

// The ProductsPage component
const ProductsPage = () => {
  // Hook to read URL search parameters
  const [searchParams] = useSearchParams();
  
  // State for the search input value
  const [searchTerm, setSearchTerm] = useState('');
  
  // State to hold the products that match the search filter
  const [filteredProducts, setFilteredProducts] = useState(products);

  // This effect runs whenever the URL's search parameters change (e.g., from header search)
  useEffect(() => {
    // Get the search query 'q' from the URL, or default to an empty string
    const queryFromUrl = searchParams.get('q') || '';
    setSearchTerm(queryFromUrl); // Update the search bar's text

    // Split the search query into individual words for a more flexible search
    const searchWords = queryFromUrl.toLowerCase().split(' ').filter(word => word);

    if (searchWords.length > 0) {
      // Filter products based on the search words
      const newProducts = products.filter(product => {
        // Combine product name and category into a single searchable text
        const productText = `${product.name.toLowerCase()} ${product.category.toLowerCase()}`;
        // Check if every search word is included in the product text
        return searchWords.every(word => productText.includes(word));
      });
      setFilteredProducts(newProducts);
    } else {
      // If the search bar is empty, show all products
      setFilteredProducts(products);
    }
  }, [searchParams]); // Rerun this effect only when searchParams change

  return (
    <>
      <div className="bg-gray-50 min-h-screen">
        
        {/* Hero banner section */}
        <section className="relative bg-gradient-to-r from-orange-100 to-red-200 h-80 flex items-center justify-center">
          <img 
            src="https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
            alt="Shopping background"
            className="absolute inset-0 w-full h-full object-cover opacity-20"
          />
          <div className="relative text-center z-10 p-4">
            <h1 className="text-5xl font-extrabold text-gray-800 drop-shadow-md">Explore Our Collection</h1>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Find everything you need, from trendy fashion to the latest gadgets. Quality you can trust, prices you'll love.
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 py-16">
          
          {/* Animated search bar section */}
          <div className="flex justify-center mb-16">
            <Motion.div
              className="relative w-full max-w-lg"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="absolute top-1/2 left-4 transform -translate-y-1/2 text-gray-400">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              
              <input
                type="text"
                placeholder="Search by product name or category..."
                className="w-full pl-12 pr-4 py-3 bg-white border-2 border-gray-200 rounded-full shadow-sm focus:outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400 transition-all duration-300"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </Motion.div>
          </div>

          {/* Product slider or "Not Found" message */}
          {filteredProducts.length > 0 ? (
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              spaceBetween={30}
              loop={filteredProducts.length > 4}
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              pagination={{ clickable: true, dynamicBullets: true }}
              navigation={true}
              breakpoints={{
                640: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
                1280: { slidesPerView: 4 },
              }}
              className="mySwiper !pb-12"
            >
              {filteredProducts.map(product => (
                <SwiperSlide key={product.id}>
                  <ProductCard product={product} />
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <div className="text-center py-16">
              <h3 className="text-2xl font-semibold text-gray-700">No Products Found</h3>
              <p className="text-gray-500 mt-2">Try a different search term.</p>
            </div>
          )}
        </div>
      </div>

      <OfferBanner />
    </>
  );
};

// Export the component
export default ProductsPage;