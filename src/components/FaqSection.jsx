// Import necessary hooks, data, and components
import React, { useState } from 'react';
import { faqs } from '../data/faqs'; // Demo data for the FAQ section
import FaqItem from './FaqItem'; // The component for a single FAQ item

// The FaqSection component, which displays the entire FAQ section
const FaqSection = () => {
  // State to keep track of which FAQ item is currently open.
  // We initialize it to 0, so the first question is open by default.
  const [openIndex, setOpenIndex] = useState(0);

  return (
    // Main section container with background color and padding
    <section className="bg-orange-50 py-14">
      <div className="container mx-auto px-4">
        {/* Two-column layout for the section */}
        <div className="flex flex-col lg:flex-row gap-12 items-center"> 
          
          {/* Left Column: Title, description, and Lottie animation */}
          <div className="lg:w-1/3 text-center lg:text-left">
            <h2 className="text-4xl font-bold text-gray-800">Frequently Asked Questions</h2>
            <p className="text-gray-600 mt-4">
              Have questions? We're here to help. Find answers to common queries about our products, shipping, and returns.
            </p>

            {/* Lottie animation */}
            <div className="mt-8 flex justify-center lg:justify-start">
              <dotlottie-wc
                src="https://lottie.host/dd12b435-ea59-49c1-ad3a-50b5145664dc/dISmv8iDgi.lottie"
                style={{ width: '250px', height: '250px' }} 
                autoplay
                loop
              ></dotlottie-wc>
            </div>
          </div>

          {/* Right Column: The accordion of FAQ items */}
          <div className="lg:w-2/3 w-full"> 
            {/* Map over the faqs data and render an FaqItem for each question */}
            {faqs.map((faq, index) => (
              <FaqItem 
                key={faq.id}
                faq={faq}
                index={index}
                openIndex={openIndex}
                setOpenIndex={setOpenIndex}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Export the component for use in other parts of the application
export default FaqSection;