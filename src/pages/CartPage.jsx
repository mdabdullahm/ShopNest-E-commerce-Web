// Import necessary libraries, hooks, and components
import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.js'; // Custom hook to access cart state and functions
import { FaTrashAlt } from 'react-icons/fa'; // Icon for the remove button

// The CartPage component
const CartPage = () => {
  // Get cart items and functions from the CartContext
  const { cartItems, removeFromCart, updateQuantity } = useCart();

  // Calculate the total price of all items in the cart
  const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">Your Shopping Cart</h1>

        {/* Conditionally render content based on whether the cart is empty */}
        {cartItems.length === 0 ? (
          // Display this message if the cart is empty
          <div className="text-center py-16 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-gray-700">Your cart is empty.</h2>
            <p className="mt-2 text-gray-500">Looks like you haven't added anything to your cart yet.</p>
            <Link to="/products" className="mt-6 inline-block bg-orange-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-orange-600 transition-colors">
              Continue Shopping
            </Link>
          </div>
        ) : (
          // Display the cart items and order summary if not empty
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column: List of cart items */}
            <div className="lg:col-span-2 bg-white rounded-lg shadow-md p-6 space-y-4">
              {cartItems.map(item => (
                <div key={item.id} className="flex items-center justify-between border-b pb-4 last:border-b-0 last:pb-0">
                  <div className="flex items-center gap-4">
                    <img src={item.image || item.images?.[0]} alt={item.name} className="w-24 h-24 object-cover rounded-lg" />
                    <div>
                      <h3 className="font-semibold text-lg">{item.name}</h3>
                      <p className="text-gray-500">${item.price.toFixed(2)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    {/* Quantity Selector */}
                    <div className="flex items-center border rounded-md">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-3 py-1 font-bold">-</button>
                      <span className="px-4 py-1">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-3 py-1 font-bold">+</button>
                    </div>
                    {/* Remove Item Button */}
                    <button onClick={() => removeFromCart(item.id)} className="text-gray-500 hover:text-red-600 transition-colors">
                      <FaTrashAlt size={20} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column: Order Summary */}
            <div className="lg:col-span-1 bg-white rounded-lg shadow-md p-6 h-fit">
              <h2 className="text-2xl font-bold border-b pb-4">Order Summary</h2>
              <div className="flex justify-between items-center mt-4 text-lg">
                <span>Subtotal</span>
                <span className="font-semibold">${totalPrice.toFixed(2)}</span>
              </div>
              <p className="text-sm text-gray-500 mt-2">Shipping and taxes calculated at checkout.</p>
              <button className="w-full mt-6 bg-gray-800 text-white font-bold py-3 rounded-lg hover:bg-indigo-600 transition-colors">
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;