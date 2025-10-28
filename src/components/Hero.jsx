// Import necessary libraries and components
import React from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';

// Import Swiper's CSS for styling
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';

// Import child components
import StatsCounter from './StatsCounter';
import ProductMarquee from './ProductMarquee';

// The Hero component, which is the main banner section of the homepage
const Hero = () => {
  // Data for the animated statistics counters
  const statsData = [
    { end: 1200, label: 'Total Products', suffix: '+' },
    { end: 5, label: 'Happy Customers', suffix: 'K+' },
    { end: 10, label: 'Orders Delivered', suffix: 'K+' },
    { end: 4.8, label: 'Customer Ratings' },
  ];
  
  // Array of image URLs for the hero slider
  const heroImages = [
    'https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    'https://i.ibb.co/bgwTGSqw/istockphoto-1073935306-612x612.webp',
  ];

  return (
    // Main section container with relative positioning for the background Lottie animation
    <section className="relative bg-orange-100 overflow-hidden">
      <div className="container mx-auto px-4 py-12 md:py-18">
        {/* Two-column layout for the hero content */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          
          {/* Left Column: Text content, CTA button, and stats */}
          <div className="md:w-1/2 text-center md:text-left z-10">
            <h1 className="text-4xl lg:text-5xl font-extrabold text-gray-800 leading-tight mb-4">
              Discover Your Next Favorite Thing
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              From trendy fashion to the latest gadgets, find everything you need in one place. Quality products, unbeatable prices.
            </p>
            <Link 
              to="/products" 
              className="bg-red-500 text-white font-bold py-3 px-8 rounded-full hover:bg-red-600 transition duration-300 ease-in-out transform hover:scale-105 shadow-lg inline-block"
            >
              Shop Now
            </Link>
            {/* Statistics counters */}
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8">
              {statsData.map((stat, index) => (
                <StatsCounter key={index} {...stat} />
              ))}
            </div>
          </div>

          {/* Right Column: Image slider */}
          <div className="md:w-1/2 w-full mt-10 md:mt-0 z-10">
            <Swiper
              modules={[Autoplay, EffectFade, Pagination]}
              spaceBetween={30}
              slidesPerView={1}
              loop={true}
              effect={'fade'} // Use a fade transition effect
              autoplay={{ delay: 3000, disableOnInteraction: false }}
              pagination={{ clickable: true }}
              className="myHeroSwiper rounded-lg shadow-xl"
            >
              {heroImages.map((src, index) => (
                <SwiperSlide key={index}>
                  <img src={src} alt={`Hero image ${index + 1}`} className="w-full h-full object-cover aspect-[4/3]" />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
          
        </div>
      </div>
      
      {/* Background Lottie animation, positioned absolutely and behind other content */}
      <div className="hidden lg:block absolute top-1/2 left-[40%] transform -translate-x-1/2 -translate-y-1/2 z-0">
        <dotlottie-wc
          src="https://lottie.host/f975d8d9-c438-420a-bc06-24b9ca1f2f6d/r8I1IZuQ2V.lottie"
          style={{ width: '300px', height: '300px', opacity: 0.9 }}
          autoplay
          loop
        ></dotlottie-wc>
      </div>
      
      {/* Product names marquee below the hero content */}
      <ProductMarquee />
      
    </section>
  );
};

export default Hero;