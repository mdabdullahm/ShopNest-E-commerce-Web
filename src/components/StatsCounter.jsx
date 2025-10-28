// Import React and the CountUp component from the 'react-countup' library
import CountUp from 'react-countup';

/**
 * A reusable component that displays an animated number counter.
 * It animates a number from 0 to a specified `end` value.
 *
 * @param {number} end - The final number to count up to.
 * @param {string} label - The text label to display below the number.
 * @param {string} [suffix=''] - An optional suffix to display after the number (e.g., '+', 'K+').
 */
const StatsCounter = ({ end, label, suffix = '' }) => {
  return (
    // Centered container for the counter
    <div className="text-center">
      {/* The main heading that displays the animated number */}
      <h3 className="text-3xl lg:text-4xl font-bold text-gray-800">
        {/*
          The CountUp component handles the animation.
          - `end`: The target number.
          - `duration`: The animation duration in seconds.
          - `enableScrollSpy`: The animation will only start when the component becomes visible in the viewport.
        */}
        <CountUp end={end} duration={3} enableScrollSpy />
        
        {/* Display the optional suffix after the number */}
        {suffix}
      </h3>
      {/* The label describing what the number represents */}
      <p className="text-sm text-gray-600 mt-1">{label}</p>
    </div>
  );
};

// Export the component for use in other parts of the application
export default StatsCounter;