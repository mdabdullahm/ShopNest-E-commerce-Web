// Import all the section components that make up the homepage
import React from 'react';
import Hero from '../components/Hero';
import ProductImageMarquee from '../components/ProductImageMarquee';
import FeaturedProducts from '../components/FeaturedProducts';
import Testimonials from '../components/Testimonials';
import OfferBanner from '../components/OfferBanner';
import AboutStory from '../components/AboutStory';
import FaqSection from '../components/FaqSection';
import Newsletter from '../components/Newsletter';

// The HomePage component, which assembles all sections for the main landing page
const HomePage = () => {
  return (
    // Using a React Fragment (<>) to group multiple components without adding an extra node to the DOM
    <>
      {/* Hero section: The main banner at the top of the page */}
      <Hero />
      
      {/* ProductImageMarquee: A scrolling banner of product images */}
      <ProductImageMarquee />
      
      {/* FeaturedProducts: A grid of featured or popular products */}
      <FeaturedProducts />
      
      {/* Testimonials: Customer reviews and feedback slider */}
      <Testimonials />
      
      {/* OfferBanner: A special promotional banner */}
      <OfferBanner />
      
      {/* AboutStory: A brief section about the company's story */}
      <AboutStory />
      
      {/* FaqSection: A section for frequently asked questions */}
      <FaqSection />
      
      {/* Newsletter: A form for users to subscribe to the newsletter */}
      <Newsletter />
    </>
  );
};

// Export the HomePage component for use in routing
export default HomePage;