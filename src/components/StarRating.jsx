// Import the main React library
import React from 'react';

/**
 * A reusable component to display a star rating based on a numeric value.
 * It supports full, half, and empty stars.
 *
 * @param {number} rating - The rating value (e.g., 4.5).
 * @param {number|null} count - The total number of reviews. If null, the count is not displayed.
 */
const StarRating = ({ rating, count }) => {
  // Calculate the number of full, half, and empty stars to display
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  // Define SVG path data for the star shapes to keep the JSX clean
  const fullStarPath = "M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z";
  const halfStarPath = "M10 15.27L16.18 19l-1.64-7.03L20 7.24l-7.19-.61L10 0v15.27z";

  return (
    <div className="flex items-center">
      {/* Render the full stars */}
      {Array.from({ length: fullStars }).map((_, index) => (
        <svg key={`full-${index}`} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
          <path d={fullStarPath} />
        </svg>
      ))}

      {/* Render a half star if necessary */}
      {hasHalfStar && (
        <svg key="half" className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
          {/* A slight transform is used to align the half-star path correctly */}
          <path d={halfStarPath} transform="scale(1, 1) translate(-2, 0)" />
        </svg>
      )}

      {/* Render the remaining empty stars */}
      {Array.from({ length: emptyStars }).map((_, index) => (
        <svg key={`empty-${index}`} className="w-4 h-4 text-gray-300" fill="currentColor" viewBox="0 0 20 20">
          <path d={fullStarPath} />
        </svg>
      ))}

      {/* Display the review count if it is provided (not null) */}
      {count && <span className="text-xs text-gray-500 ml-2">({count})</span>}
    </div>
  );
};

// Export the component for use in other parts of the application
export default StarRating;