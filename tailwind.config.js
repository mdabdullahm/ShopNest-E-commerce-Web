// Import the typography plugin for styling raw HTML content (like in blog posts)
import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  // Configure files to be scanned by Tailwind CSS for classes
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  
  // Define and extend the default theme of Tailwind CSS
  theme: {
    extend: {
      // Define custom animations
      animation: {
        // Animation for the text banner (moves from right to left)
        marquee: 'marquee linear infinite',
        // Animation for the image gallery (moves from left to right)
        'marquee-final': 'marquee-final linear infinite',
      },
      // Define the keyframes for the custom animations
      keyframes: {
        // Keyframes for the 'marquee' animation
        marquee: {
          '0%': { transform: 'translateX(0)' }, // Starting position
          '100%': { transform: 'translateX(var(--transform-distance))' }, // Ending position (distance is set dynamically in JS)
        },
        // Keyframes for the 'marquee-final' (reverse) animation
        'marquee-final': {
          '0%': { transform: 'translateX(var(--transform-distance))' }, // Starting position (from the left)
          '100%': { transform: 'translateX(0)' }, // Ending position (back to original)
        },
      },
    },
  },

  // Add plugins to extend Tailwind's functionality
  plugins: [
    // Enable the official Tailwind CSS Typography plugin
    typography,
  ],
}