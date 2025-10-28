// Import necessary hooks and data
import React, { useRef, useEffect, useState } from 'react';
import { products } from '../data/products';

/**
 * A component that displays a continuous scrolling marquee of product images.
 * This works similarly to the ProductMarquee, but for images.
 */
const ProductImageMarquee = () => {
  // A ref to measure the width of the first list of images
  const firstListRef = useRef(null);
  // State to store the calculated width for the CSS animation
  const [distance, setDistance] = useState(0);

  // This effect sets up a ResizeObserver to dynamically measure the content width.
  useEffect(() => {
    const listElement = firstListRef.current;
    if (!listElement) return;

    const observer = new ResizeObserver(() => {
      if (listElement) {
        setDistance(listElement.offsetWidth);
      }
    });

    observer.observe(listElement);
    
    // Cleanup function to disconnect the observer
    return () => observer.disconnect();
  }, []); // Runs only once on component mount

  // Calculate the animation duration based on the content width to maintain consistent speed.
  const duration = distance / 120;

  return (
    <section className="py-10 overflow-hidden bg-gradient-to-r from-red-200 to-blue-100">
      {/* The main container for the animation */}
      <div
        className="flex animate-marquee-final" // Uses the reverse animation from tailwind.config.js
        style={{
          '--transform-distance': `-${distance}px`, // Passes the width as a CSS variable
          animationDuration: `${duration}s`,         // Sets the calculated duration
        }}
      >
        
        {/* The first list of product images (this one is measured) */}
        <div ref={firstListRef} className="flex flex-shrink-0">
          {products.map((product) => (
            <div key={product.id} className="flex-shrink-0">
              <div className="w-56 h-56"> 
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>

        {/* The second (duplicate) list to create the seamless loop */}
        <div className="flex flex-shrink-0" aria-hidden="true">
          {products.map((product) => (
            <div key={`duplicate-${product.id}`} className="flex-shrink-0">
              <div className="w-56 h-56">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductImageMarquee;