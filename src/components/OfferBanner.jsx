// Import React and the `motion` component from Framer Motion for animations
import React from 'react';
import { motion as Motion } from 'framer-motion';

// The OfferBanner component displays a promotional banner with animations
const OfferBanner = () => {
  // Define animation variants for the main banner container
  // This allows for staggered animation of child elements.
  const bannerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2, // Animate children one after another with a 0.2s delay
        ease: "easeOut"
      }
    }
  };

  // Define animation variants for individual items inside the banner (text, button)
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section className="py-20 bg-gradient-to-r from-teal-100 to-white">
      <div className="container mx-auto px-4">
        {/* The main banner component, animated with Framer Motion */}
        <Motion.div
          className="relative rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row bg-gradient-to-r from-gray-800 via-gray-900 to-black"
          variants={bannerVariants}
          initial="hidden"
          whileInView="visible" // Animation starts when the component scrolls into view
          viewport={{ once: true, amount: 0.5 }} // Trigger animation once when 50% is visible
        >
          
          {/* Left Side: Text content */}
          <div className="relative md:w-3/5 p-8 lg:p-12 z-10 text-white flex flex-col justify-center">
            <Motion.h4 variants={itemVariants} className="text-lg font-bold text-red-500 tracking-wider">
              LIMITED TIME OFFER
            </Motion.h4>
            <Motion.h2 variants={itemVariants} className="text-4xl lg:text-6xl font-extrabold my-1 drop-shadow-lg">
              35% <span className="text-red-500">OFF</span>
            </Motion.h2>
            <Motion.p variants={itemVariants} className="max-w-md text-gray-300 mt-2">
              Discover amazing deals on our best-selling products. Don't miss out on this exclusive offer!
            </Motion.p>
            <Motion.button
              variants={itemVariants}
              className="mt-6 bg-red-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-red-600 transition duration-300 shadow-lg self-start"
              whileHover={{ scale: 1.05 }} // Animation on hover
              whileTap={{ scale: 0.95 }}   // Animation on click/tap
            >
              ORDER NOW
            </Motion.button>
          </div>

          {/* Right Side: Image */}
          <div className="md:w-2/5 relative h-80 md:h-auto"> 
            <Motion.img 
              src="https://img.freepik.com/free-photo/handsome-man-with-glasses_144627-1863.jpg?w=996" 
              alt="Man in sunglasses"
              className="w-full h-full object-cover absolute top-0 left-0"
              initial={{ scale: 1.2, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              viewport={{ once: true }}
            />
          </div>
        </Motion.div>
      </div>
    </section>
  );
};

export default OfferBanner;