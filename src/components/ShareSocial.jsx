// Import social media icons from react-icons
import { FaFacebookF, FaTwitter, FaInstagram, FaWhatsapp } from 'react-icons/fa';
// Import the `motion` component from Framer Motion for animations, aliased as `Motion`
import { motion as Motion } from 'framer-motion';

// The ShareSocial component displays social media sharing links
const ShareSocial = () => {
  // Get the current page's URL to be used in the sharing links
  const currentUrl = window.location.href;
  // Define a default text to be shared along with the URL
  const shareText = "Check out this amazing collection at ShopNest!";

  // Define Framer Motion variants for the hover animation on icons
  const iconVariants = {
    hover: { scale: 1.2, rotate: 5 } // On hover, scale up and rotate slightly
  };

  return (
    <section className="bg-white py-16">
      <div className="container mx-auto px-4 text-center">
        {/* Section title and subtitle */}
        <h2 className="text-3xl font-bold text-gray-800">Share with Your Friends!</h2>
        <p className="mt-2 text-gray-600">If you love our collection, share it with the world.</p>
        
        {/* Container for the social media icons */}
        <div className="flex justify-center gap-6 md:gap-8 mt-8 text-3xl">
          
          {/* Facebook Share Link */}
          <Motion.a 
            href={`https://www.facebook.com/sharer/sharer.php?u=${currentUrl}`} 
            target="_blank" 
            rel="noopener noreferrer" // Security best practice for opening new tabs
            className="text-gray-500 hover:text-blue-600 transition-colors"
            variants={iconVariants}
            whileHover="hover"
          >
            <FaFacebookF />
          </Motion.a>
          
          {/* Twitter Share Link */}
          <Motion.a 
            href={`https://twitter.com/intent/tweet?url=${currentUrl}&text=${shareText}`}
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-gray-500 hover:text-sky-500 transition-colors"
            variants={iconVariants}
            whileHover="hover"
          >
            <FaTwitter />
          </Motion.a>

          {/* Instagram Profile Link (direct sharing is not supported via URL) */}
          <Motion.a 
            href="https://www.instagram.com/" // Replace with your actual Instagram profile URL
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-gray-500 hover:text-pink-500 transition-colors"
            variants={iconVariants}
            whileHover="hover"
          >
            <FaInstagram />
          </Motion.a>
          
          {/* WhatsApp Share Link */}
          <Motion.a 
            href={`https://api.whatsapp.com/send?text=${shareText} ${currentUrl}`}
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-gray-500 hover:text-green-500 transition-colors"
            variants={iconVariants}
            whileHover="hover"
          >
            <FaWhatsapp />
          </Motion.a>
        </div>
      </div>
    </section>
  );
};

// Export the component for use in other parts of the application
export default ShareSocial;