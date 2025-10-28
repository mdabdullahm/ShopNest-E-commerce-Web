// Import the main React library
import React from 'react';

// Import core Swiper components for React
import { Swiper, SwiperSlide } from 'swiper/react';

// Import specific Swiper modules to add functionality like pagination, autoplay, and the coverflow effect
import { Pagination, Autoplay, EffectCoverflow } from 'swiper/modules';

// Import the necessary CSS files for Swiper to function and look correctly
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';

// Import the demo data for testimonials
import { testimonials } from '../data/testimonials';

// Import the reusable StarRating component to display ratings
import StarRating from './StarRating';

// The Testimonials component, which displays customer reviews in a slider
const Testimonials = () => {
  return (
    // Main section container with background color and padding
    <section className="bg-orange-50 py-14">
      <div className="container mx-auto px-4">
        {/* Section title and subtitle */}
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-4">What Our Customers Say</h2>
        <p className="text-center text-gray-500 mb-12">Real stories from our happy customers</p>

        {/* The main Swiper component for the slider */}
        <Swiper
          effect={'coverflow'}      // Use the coverflow effect for a 3D-like transition
          grabCursor={true}         // Show a "grab" cursor on hover
          centeredSlides={true}     // Keep the active slide in the center
          slidesPerView={'auto'}    // Let Swiper determine the number of slides based on their width
          loop={true}               // Enable infinite looping of slides
          autoplay={{
            delay: 3000,            // Change slide every 3 seconds
            disableOnInteraction: false, // Autoplay continues even after user interaction
          }}
          coverflowEffect={{        // Specific settings for the coverflow effect
            rotate: 50,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true,
          }}
          pagination={{ clickable: true }} // Show clickable pagination dots at the bottom
          modules={[EffectCoverflow, Pagination, Autoplay]} // Register the imported modules to be used
          className="mySwiper !pb-12" // Add custom class and padding-bottom for pagination dots
        >
          {/* Map over the testimonials data to create a slide for each review */}
          {testimonials.map((testimonial) => (
            <SwiperSlide key={testimonial.id} style={{ width: '320px' }}>
              {/* This container holds a single testimonial card */}
              <div className="relative pt-10">
                {/* 1. The avatar image, positioned absolutely on top of the card */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 z-10">
                  <img src={testimonial.avatar} alt={testimonial.name} className="w-20 h-20 rounded-full border-4 border-white shadow-md" />
                </div>

                {/* 2. The main white card content, with padding-top to make space for the avatar */}
                <div className="bg-white pt-12 p-8 rounded-xl shadow-lg">
                  <div className="text-center">
                    <h3 className="text-xl font-semibold text-gray-800">{testimonial.name}</h3>
                    <div className="flex justify-center my-2">
                      {/* Using the StarRating component without passing a 'count' */}
                      <StarRating rating={testimonial.rating} count={null} />
                    </div>
                    <p className="text-gray-600 italic">"{testimonial.quote}"</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

// Export the component for use in other parts of the application
export default Testimonials;