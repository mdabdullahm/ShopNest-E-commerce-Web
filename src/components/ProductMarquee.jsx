// Import necessary hooks and data
import React, { useRef, useEffect, useState } from 'react';
import { products } from '../data/products';

/**
 * A component that displays a continuous scrolling marquee of product names.
 * It uses a CSS animation driven by dynamically calculated width.
 */
const ProductMarquee = () => {
  // A ref to measure the width of the first list of product names
  const firstListRef = useRef(null);
  // State to store the calculated width (distance to transform)
  const [distance, setDistance] = useState(0);

  // Extract just the names from the products array
  const productNames = products.map(p => p.name);

  // This effect runs once on mount to set up a ResizeObserver.
  // The observer watches for size changes in the `firstListRef` element
  // and updates the `distance` state with its width.
  useEffect(() => {
    const listElement = firstListRef.current;
    if (!listElement) return;

    // The observer ensures we get the correct width even after content (like fonts) loads
    const observer = new ResizeObserver(() => {
      if (listElement) {
        setDistance(listElement.offsetWidth);
      }
    });

    observer.observe(listElement);
    
    // Cleanup: disconnect the observer when the component unmounts
    return () => observer.disconnect();
  }, []); // Empty dependency array means this runs only once

  // Calculate the animation duration dynamically based on the width.
  // A larger width results in a longer duration, keeping the speed consistent.
  const duration = distance / 100; 

  return (
    <div className="bg-gray-800 py-3 w-full overflow-hidden">
      {/* The main container for the animation */}
      <div
        className="flex animate-marquee" // `animate-marquee` is defined in tailwind.config.js
        style={{
          '--transform-distance': `-${distance}px`, // Pass the calculated distance as a CSS variable
          animationDuration: `${duration}s`,         // Set the dynamic duration
        }}
      >
        {/* The first list of product names (this one is measured) */}
        <div ref={firstListRef} className="flex flex-shrink-0">
          {productNames.map((name, index) => (
            <div key={index} className="flex items-center whitespace-nowrap px-4">
              <span className="text-white text-lg font-semibold">{name}</span>
              <span className="text-orange-400 text-2xl ml-4">•</span>
            </div>
          ))}
        </div>

        {/* The second (duplicate) list, to create the seamless looping effect */}
        <div className="flex flex-shrink-0" aria-hidden="true">
          {productNames.map((name, index) => (
            <div key={`duplicate-${index}`} className="flex items-center whitespace-nowrap px-4">
              <span className="text-white text-lg font-semibold">{name}</span>
              <span className="text-orange-400 text-2xl ml-4">•</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductMarquee;