// Import necessary libraries, hooks, and components
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import StarRating from './StarRating';
import { useCart } from '../context/CartContext.js'; // Hook to access cart functionalities
import { useAuth } from '../context/AuthContext.js'; // Hook to check authentication status

/**
 * A reusable component to display a single product in a card format.
 * @param {object} product - The product object containing details like name, price, image, etc.
 */
const ProductCard = ({ product }) => {
  // Destructure product properties for easier access
  const { id, name, image, price, category, rating } = product;
  
  // Get functions from our custom hooks
  const { addToCart } = useCart();
  const { requireAuth } = useAuth();

  // This function handles the "Add to Cart" button click.
  // It first checks if the user is logged in using `requireAuth`.
  const handleAddToCart = () => {
    requireAuth(() => {
      addToCart(product); // If logged in, add the product to the cart
      toast.success(`${product.name} added to cart!`); // Show a success notification
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden group transition-transform duration-300 hover:shadow-xl hover:-translate-y-2">
      {/* The entire card is a link to the product's detail page */}
      <Link to={`/product/${id}`} className="block">
        <div className="relative h-64">
          {/* Product image. Shows a placeholder if the image is missing. */}
          <img 
            src={image || 'https://placehold.co/600x400/EEE/31343C?text=No+Image'} 
            alt={name} 
            className="w-full h-full object-cover" 
          />
        </div>
        <div className="p-4">
          <p className="text-sm text-gray-500 mb-1">{category}</p>
          <h3 className="text-lg font-semibold text-gray-800 truncate mb-2">{name}</h3>
          <div className="flex justify-between items-center">
            <p className="text-xl font-bold text-red-500">${price.toFixed(2)}</p>
            {/* Display star rating only if rating data exists */}
            {rating && <StarRating rating={rating.rate} count={rating.count} />}
          </div>
        </div>
      </Link>
      {/* "Add to Cart" button is outside the Link to have its own click action */}
      <div className="p-4 pt-0 mt-2">
        <button 
          onClick={handleAddToCart}
          className="w-full bg-gray-800 text-white py-2 rounded-md hover:bg-indigo-600 transition-colors duration-300"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;