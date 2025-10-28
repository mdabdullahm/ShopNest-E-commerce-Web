// Import necessary libraries and components
import React from 'react';
import { Link } from 'react-router-dom';
import CountUp from 'react-countup';
import Testimonials from '../components/Testimonials';

// Reusable component for a team member card
const TeamMemberCard = ({ member }) => (
  <div className="text-center">
    <img src={member.image} alt={member.name} className="w-40 h-40 rounded-full mx-auto object-cover shadow-lg mb-4" />
    <h3 className="text-xl font-bold text-gray-800">{member.name}</h3>
    <p className="text-orange-500">{member.role}</p>
  </div>
);

// Demo data for the team members section
const teamMembers = [
  { name: 'John Doe', role: 'Founder & CEO', image: 'https://randomuser.me/api/portraits/men/75.jpg' },
  { name: 'Jane Smith', role: 'Head of Design', image: 'https://randomuser.me/api/portraits/women/75.jpg' },
  { name: 'Peter Jones', role: 'Marketing Director', image: 'https://randomuser.me/api/portraits/men/76.jpg' },
  { name: 'Emily White', role: 'Operations Manager', image: 'https://randomuser.me/api/portraits/women/76.jpg' },
];

// The AboutPage component
const AboutPage = () => {
  return (
    <div className="bg-white">
      {/* 1. Hero Section */}
      <section className="relative h-96 flex items-center justify-center text-center text-white">
        <img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" alt="Our Team" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative z-10 p-4">
          <h1 className="text-5xl md:text-6xl font-extrabold">About ShopNest</h1>
          <p className="mt-4 text-lg text-gray-200">Crafting Quality, Delivering Happiness Since 2024.</p>
        </div>
      </section>

      {/* 2. About Company Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2 flex justify-center">
            <dotlottie-wc
              src="https://lottie.host/7e3c5ad5-dd0d-4e5d-b8fd-d494b9f61935/ESq1DKymxn.lottie"
              style={{ width: '400px', height: '400px' }}
              autoplay
              loop
            ></dotlottie-wc>
          </div>
          <div className="lg:w-1/2 text-center lg:text-left">
            <h2 className="text-4xl font-bold text-gray-800">Our Story</h2>
            <p className="text-gray-600 mt-4 leading-relaxed">
              ShopNest was born from a passion for unique, high-quality products that bring joy to everyday life. We started as a small online store with a big dream: to create a shopping experience that is personal, enjoyable, and trustworthy. Today, we are proud to serve thousands of happy customers, but our core mission remains the same.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Mission & Vision Section */}
      <section className="py-20 bg-orange-50">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="text-center p-8">
            <h3 className="text-3xl font-bold text-gray-800">Our Mission</h3>
            <p className="mt-4 text-gray-600">To provide an unparalleled selection of high-quality products, exceptional customer service, and a seamless shopping experience from start to finish.</p>
          </div>
          <div className="text-center p-8">
            <h3 className="text-3xl font-bold text-gray-800">Our Vision</h3>
            <p className="mt-4 text-gray-600">To become the most trusted and beloved online shopping destination, known for our commitment to quality, innovation, and customer happiness.</p>
          </div>
        </div>
      </section>

      {/* 4. Team Members Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-gray-800">Meet Our Team</h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">The passionate individuals behind ShopNest, dedicated to bringing you the best.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mt-12">
            {teamMembers.map(member => <TeamMemberCard key={member.name} member={member} />)}
          </div>
        </div>
      </section>

      {/* 5. Company Achievements/Counter Section */}
      <section className="py-20 bg-gray-800 text-white">
        <div className="container mx-auto px-4 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div>
            <h3 className="text-5xl font-bold"><CountUp end={5000} duration={3} enableScrollSpy />+</h3>
            <p className="text-gray-400 mt-2">Happy Customers</p>
          </div>
          <div>
            <h3 className="text-5xl font-bold"><CountUp end={10000} duration={3} enableScrollSpy />+</h3>
            <p className="text-gray-400 mt-2">Orders Completed</p>
          </div>
          <div>
            <h3 className="text-5xl font-bold"><CountUp end={25} duration={3} enableScrollSpy />+</h3>
            <p className="text-gray-400 mt-2">Years Experience</p>
          </div>
        </div>
      </section>

      {/* 6. Testimonials Section */}
      <Testimonials />

      {/* 7. Call-to-Action/Contact Section */}
      <section className="py-20 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-800">Have a Question?</h2>
          <p className="text-gray-600 mt-4 max-w-xl mx-auto">We'd love to hear from you. Get in touch with our team for any inquiries or feedback.</p>
          <Link to="/contact" className="mt-8 inline-block bg-orange-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-orange-600 transition-colors">
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;