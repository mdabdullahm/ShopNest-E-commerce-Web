// Import the main React library
import React from 'react';

// The Newsletter component displays a subscription form section
const Newsletter = () => {
  return (
    // Main section with a dark background
    <section className="bg-gray-800">
      <div className="container mx-auto px-4 py-16">
        {/* The white card container for the content */}
        <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden p-8 md:p-12">
          {/* Subtle background pattern using SVG */}
          <div className="absolute inset-0 z-0 opacity-5">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="a" patternUnits="userSpaceOnUse" width="40" height="40" patternTransform="scale(2) rotate(45)">
                  <rect x="0" y="0" width="100%" height="100%" fill="none"/>
                  <path d="M10-2.5v5l-10 10v5l10-10v5L0 22.5v5L10 17.5v5l-10 10v5L10 27.5v5l10-10v-5l-10 10v-5l10-10v-5L10-2.5z" strokeWidth="1" stroke="hsla(259, 0%, 0%, 1)" fill="none"/>
                </pattern>
              </defs>
              <rect width="800%" height="800%" transform="translate(0,0)" fill="url(#a)"/>
            </svg>
          </div>

          {/* Main content with a two-column layout */}
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            {/* Left side: Title and description */}
            <div className="lg:w-1/2 text-center lg:text-left">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Subscribe to Our Newsletter</h2>
              <p className="text-gray-600 mt-2">Get the latest updates on new products, special offers, and exclusive discounts delivered right to your inbox.</p>
            </div>

            {/* Right side: Subscription form */}
            <div className="w-full lg:w-1/2">
              <form 
                className="flex flex-col sm:flex-row gap-3"
                onSubmit={(e) => e.preventDefault()} // Prevent default form submission for this demo
              >
                <input type="email" placeholder="Enter your email address" className="w-full px-5 py-3 rounded-lg border-2 border-gray-200 focus:outline-none focus:border-orange-500 transition-colors" required />
                <button type="submit" className="bg-orange-500 text-white font-semibold px-8 py-3 rounded-lg hover:bg-orange-600 transition-colors duration-300 shadow-md">Subscribe</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Export the component
export default Newsletter;