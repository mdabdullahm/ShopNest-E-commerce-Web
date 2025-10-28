// Import necessary libraries and hooks
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

// The SignupPage component
const SignupPage = () => {
  // Hook to programmatically navigate to other pages
  const navigate = useNavigate();
  
  // States to hold form input values
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Function to handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent the default form submission behavior (page reload)

    // Retrieve existing users from localStorage, or initialize an empty array if none exist
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Check if a user with the same email already exists
    const existingUser = users.find(user => user.email === email);
    if (existingUser) {
      toast.error('This email is already registered. Please login.');
      return; // Stop the function execution
    }

    // Create a new user object and add it to the users array
    const newUser = { name, email, password };
    const updatedUsers = [...users, newUser];
    
    // Save the updated users array back to localStorage
    localStorage.setItem('users', JSON.stringify(updatedUsers));

    // Show a success message
    toast.success('Account Created Successfully!');
    
    // Redirect the user to the login page after a short delay
    setTimeout(() => {
      navigate('/login');
    }, 1500);
  };

  return (
    // Main container with a background image
    <div 
      className="min-h-screen flex items-center justify-center p-4 bg-cover bg-center"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1481437156560-3205f6a55735?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80')" }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-25"></div>
      
      {/* Main card with a two-column layout */}
      <div className="relative w-full max-w-4xl flex flex-col md:flex-row bg-gradient-to-r from-emerald-200 to-white shadow-2xl rounded-2xl overflow-hidden">
        
        {/* Left column with Lottie animation and welcome text */}
        <div className="w-full md:w-1/2 bg-gradient-to-r from-cyan-300 to-white p-8 md:p-12 flex flex-col items-center justify-center text-center text-black">
          <dotlottie-wc src="https://lottie.host/e9f55fc2-9422-4928-9063-eaee284c2bbe/Oa9dyKofzE.lottie" style={{ width: '300px', height: '300px' }} autoplay loop></dotlottie-wc>
          <h2 className="text-3xl font-bold mt-4">Join Our Community!</h2>
          <p className="mt-2 text-black">Create an account to enjoy a personalized shopping experience.</p>
        </div>

        {/* Right column with the signup form */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Create Your Account</h2>
          <p className="text-gray-500 mb-8">It's quick and easy.</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="full-name" className="font-semibold text-gray-700">Full Name</label>
              <input id="full-name" type="text" value={name} onChange={(e) => setName(e.target.value)} required className="mt-1 w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400" />
            </div>
            <div>
              <label htmlFor="email-address" className="font-semibold text-gray-700">Email Address</label>
              <input id="email-address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="mt-1 w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400" />
            </div>
            <div>
              <label htmlFor="password" className="font-semibold text-gray-700">Password</label>
              <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="mt-1 w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400" />
            </div>
            
            <button type="submit" className="w-full bg-indigo-600 text-white font-bold py-3 rounded-lg hover:bg-indigo-700 transition-colors shadow-md">Sign Up</button>
          </form>

          <p className="mt-8 text-center text-gray-600">
            Already have an account? <Link to="/login" className="font-medium text-indigo-600 hover:text-indigo-500">Log In</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

// Export the component
export default SignupPage;