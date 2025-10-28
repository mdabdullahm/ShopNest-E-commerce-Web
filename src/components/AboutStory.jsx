// Import the Link component from React Router for navigation
import { Link } from 'react-router-dom';

// A small, reusable component to display a feature with an icon, title, and description.
const FeatureIcon = ({ icon, title, description }) => (
  <div className="flex items-start gap-4">
    {/* Icon container with a background color */}
    <div className="flex-shrink-0 bg-orange-100 p-3 rounded-full">
      {icon}
    </div>
    {/* Text container for the title and description */}
    <div>
      <h4 className="font-semibold text-gray-800">{title}</h4>
      <p className="text-gray-500 text-sm">{description}</p>
    </div>
  </div>
);

// The AboutStory component, which displays a brief "About Us" section on the homepage.
const AboutStory = () => {
  return (
    // Main section container with background color and padding
    <section className="bg-white py-20">
      <div className="container mx-auto px-4">
        {/* Two-column layout for the image and text content */}
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          
          {/* Left Column: Image */}
          <div className="lg:w-1/2 w-full">
            <img 
              src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" 
              alt="Our workspace showing dedication to quality"
              className="rounded-xl shadow-2xl w-full h-auto object-cover"
            />
          </div>

          {/* Right Column: Text Content */}
          <div className="lg:w-1/2 w-full text-center lg:text-left">
            <h2 className="text-4xl font-bold text-gray-800">
              Our Story: From a Small Idea to Your Favorite Shop
            </h2>
            <p className="text-orange-500 font-semibold mt-2">Crafting Quality, Delivering Happiness.</p>
            <p className="text-gray-600 mt-6">
              ShopNest started with a simple idea: to bring high-quality, unique products to everyone. We believe that shopping should be an experience, not just a transaction. That's why we carefully curate every item, ensuring it meets our high standards of quality and style.
            </p>
            
            {/* Core values section */}
            <div className="mt-8 space-y-6">
              <FeatureIcon 
                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>}
                title="Quality First"
                description="We never compromise on the quality of our products."
              />
              <FeatureIcon 
                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>}
                title="Customer Happiness"
                description="Your satisfaction is our ultimate goal. We're here to help."
              />
            </div>

            {/* Call-to-action button linking to the full "About Us" page */}
            <Link to="/about" className="mt-10 inline-block bg-gray-800 text-white font-semibold py-3 px-8 rounded-lg hover:bg-indigo-600 transition-colors duration-300">
              Learn More About Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

// Export the component for use on the homepage
export default AboutStory;