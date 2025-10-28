// Import necessary libraries and components
import React from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';

// A reusable component for displaying a piece of contact information with an icon
const InfoItem = ({ icon, title, content }) => (
  <div className="flex items-start gap-4">
    <div className="flex-shrink-0 bg-orange-100 p-4 rounded-full text-orange-600">
      {icon}
    </div>
    <div>
      <h3 className="text-xl font-bold text-gray-800">{title}</h3>
      <p className="text-gray-600">{content}</p>
    </div>
  </div>
);

// The ContactPage component
const ContactPage = () => {
  return (
    <div className="bg-white">
      {/* 1. Hero Section */}
      <section className="relative py-24 text-center">
        {/* Background Image */}
        <img 
          src="https://images.unsplash.com/photo-1586769852836-bc069f19e1b6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" 
          alt="Contact us background"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        
        {/* Text Content */}
        <div className="relative z-10 p-4 text-white">
          <h1 className="text-5xl font-extrabold drop-shadow-md">Contact Us</h1>
          <p className="mt-4 text-lg text-gray-200 max-w-2xl mx-auto">
            We're here to help! Whether you have a question about our products or need assistance, feel free to reach out.
          </p>
        </div>
      </section>

      {/* Main content area with a two-column layout */}
      <div className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* 2. Contact Form */}
          <div className="bg-gradient-to-r from-teal-100 to-gray-50 p-8 rounded-lg shadow-lg">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Send Us a Message</h2>
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                  <input type="text" id="name" className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-orange-500 focus:border-orange-500" required />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                  <input type="email" id="email" className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-orange-500 focus:border-orange-500" required />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
                  <textarea id="message" rows="5" className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-orange-500 focus:border-orange-500" required></textarea>
                </div>
                <div>
                  <button type="submit" className="w-full bg-gray-800 text-white font-bold py-3 px-6 rounded-lg hover:bg-indigo-600 transition-colors">
                    Submit
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* 3. Contact Info Section */}
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-gray-800">Contact Information</h2>
            <InfoItem icon={<FaPhone size={24} />} title="Phone" content="+1 (123) 456-7890" />
            <InfoItem icon={<FaEnvelope size={24} />} title="Email" content="support@shopnest.com" />
            <InfoItem icon={<FaMapMarkerAlt size={24} />} title="Address" content="123 Shopping Lane, Commerce City, 45678" />
            <InfoItem icon={<FaClock size={24} />} title="Opening Hours" content="Mon - Fri: 9:00 AM - 6:00 PM" />
          </div>
        </div>
      </div>

      {/* 4. Google Map Section */}
      <section>
        <div className="w-full h-96">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.086438088017!2d-122.41941548468134!3d37.77492957975949!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085808c1b8f5d1b%3A0x1e27a7c1e34a6e1!2sSan%20Francisco%2C%20CA%2C%20USA!5e0!3m2!1sen!2sbd!4v1628782522774!5m2!1sen!2sbd"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            title="Our Location"
          ></iframe>
        </div>
      </section>

      {/* 5. Social Media Links */}
      <section className="py-16 bg-orange-50 text-center">
        <h2 className="text-3xl font-bold text-gray-800">Follow Us on Social Media</h2>
        <div className="flex justify-center gap-6 mt-6 text-3xl">
          <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors"><FaFacebookF /></a>
          <a href="#" className="text-gray-600 hover:text-sky-500 transition-colors"><FaTwitter /></a>
          <a href="#" className="text-gray-600 hover:text-pink-500 transition-colors"><FaInstagram /></a>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;