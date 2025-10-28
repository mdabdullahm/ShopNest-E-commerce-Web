// Import necessary libraries, hooks, and components
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaGoogle, FaFacebookF } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext.js';

// The LoginPage component
const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  
  // States for email and password inputs
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Function to handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Get registered users from localStorage
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email);

    // Validate user existence
    if (!user) {
      toast.error('Account not found. Please sign up first.');
      return;
    }

    // Validate password
    if (user.password !== password) {
      toast.error('Incorrect password. Please try again.');
      return;
    }

    // If credentials are correct, log the user in
    login({ name: user.name, email: user.email });
    toast.success('Logged In Successfully!');
    
    // Redirect to homepage after a delay
    setTimeout(() => {
      navigate('/');
    }, 1500);
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4 bg-cover bg-center"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1481437156560-3205f6a55735?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80')" }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-25"></div>
      
      {/* Main login card */}
      <div className="relative w-full max-w-4xl flex flex-col md:flex-row bg-gradient-to-r from-teal-300 to-white shadow-2xl rounded-2xl overflow-hidden">
        
        {/* Left Side: Animation and Welcome Text */}
        <div className="w-full md:w-1/2 relative hidden md:block bg-gradient-to-r from-indigo-400 to-black">
          <div className="absolute inset-0 flex items-center justify-center opacity-40">
            <dotlottie-wc src="https://lottie.host/845636d2-401f-4593-8c94-bc465ea9f1f1/FpMWrX4Fe6.lottie" style={{ width: '100%', height: '100%' }} autoplay loop></dotlottie-wc>
          </div>
          <div className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white p-8">
            <h2 className="text-4xl font-bold">Welcome Back!</h2>
            <p className="mt-2 text-gray-300 max-w-sm">
              Login to unlock exclusive offers and a seamless shopping experience.
            </p>
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Login to Your Account</h2>
          <p className="text-gray-500 mb-8">Please enter your details.</p>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email-address" className="font-semibold text-gray-700">Email Address</label>
              <input id="email-address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="mt-1 w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400" />
            </div>
            <div>
              <label htmlFor="password" className="font-semibold text-gray-700">Password</label>
              <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="mt-1 w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400" />
            </div>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center">
                <input id="remember-me" type="checkbox" className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded" />
                <label htmlFor="remember-me" className="ml-2 block text-gray-900">Remember me</label>
              </div>
              <a href="#" className="font-medium text-indigo-600 hover:text-indigo-500">Forgot your password?</a>
            </div>
            <button type="submit" className="w-full bg-indigo-600 text-white font-bold py-3 rounded-lg hover:bg-indigo-700 transition-colors shadow-md">Login</button>
          </form>
          {/* Divider and Social Login Buttons */}
          <div className="mt-8 flex items-center justify-center">
            <div className="flex-grow border-t border-gray-300"></div>
            <span className="mx-4 text-gray-500 font-semibold">OR</span>
            <div className="flex-grow border-t border-gray-300"></div>
          </div>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-3 w-full py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"><FaGoogle className="text-red-500" /><span>Continue with Google</span></button>
            <button className="flex items-center justify-center gap-3 w-full py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"><FaFacebookF className="text-blue-600" /><span>Continue with Facebook</span></button>
          </div>
          <p className="mt-8 text-center text-gray-600">
            Don’t have an account? <Link to="/signup" className="font-medium text-indigo-600 hover:text-indigo-500">Sign Up</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;