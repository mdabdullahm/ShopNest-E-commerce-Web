// Import the main React library
import React from 'react';

/**
 * A single item for the FAQ accordion.
 * It displays a question and a collapsible answer.
 *
 * @param {object} faq - The FAQ object containing the question and answer.
 * @param {number} index - The index of this item in the list.
 * @param {number} openIndex - The index of the currently open item.
 * @param {function} setOpenIndex - The function to update the openIndex state.
 */
const FaqItem = ({ faq, index, openIndex, setOpenIndex }) => {
  // Check if the current item is the one that should be open
  const isOpen = index === openIndex;

  // Handler to toggle the accordion item
  const handleClick = () => {
    // If the item is already open, clicking it again will close it (set index to null).
    // Otherwise, it sets the current item's index as the open one.
    setOpenIndex(isOpen ? null : index);
  };

  return (
    <div className="border-b border-gray-200 py-4">
      {/* The clickable button that contains the question and the toggle icon */}
      <button
        onClick={handleClick}
        className="w-full flex justify-between items-center text-left focus:outline-none"
      >
        <span className="text-lg font-semibold text-gray-800">{faq.question}</span>
        <span className="transform transition-transform duration-300">
          {/* The chevron icon rotates based on the `isOpen` state */}
          <svg className={`w-6 h-6 text-orange-500 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
          </svg>
        </span>
      </button>

      {/* The collapsible content area for the answer */}
      {/* The height is animated using `max-h` and CSS transitions */}
      <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-96 mt-4' : 'max-h-0'}`}>
        <p className="text-gray-600">
          {faq.answer}
        </p>
      </div>
    </div>
  );
};

// Export the component for use in FaqSection.jsx
export default FaqItem;