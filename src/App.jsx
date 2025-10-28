// Import necessary functions from React Router for routing
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

// Import the main layout component that wraps all pages
import MainLayout from './layouts/MainLayout';

// Import all page components for routing
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import AllProductsPage from './pages/AllProductsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import ProductDetailPage from './pages/ProductDetailPage';
import BlogPage from './pages/BlogPage';
import SingleBlogPage from './pages/SingleBlogPage';
import WishlistPage from './pages/WishlistPage';
import CartPage from './pages/CartPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';

// Define the application's routes using createBrowserRouter
const router = createBrowserRouter([
  {
    // The root path '/' will use MainLayout as the base layout
    path: '/',
    element: <MainLayout />,
    
    // Nested routes that will be rendered inside MainLayout's <Outlet />
    children: [
      { index: true, element: <HomePage /> },             // Home page
      { path: '/products', element: <ProductsPage /> },       // Shop page (with slider)
      { path: '/all-products', element: <AllProductsPage /> },// All Products page (grid view)
      { path: '/about', element: <AboutPage /> },           // About Us page
      { path: '/contact', element: <ContactPage /> },       // Contact Us page
      { path: '/product/:id', element: <ProductDetailPage /> }, // Dynamic route for a single product
      { path: '/blog', element: <BlogPage /> },             // Blog listing page
      { path: '/blog/:id', element: <SingleBlogPage /> },   // Dynamic route for a single blog post
      { path: '/cart', element: <CartPage /> },             // Shopping Cart page
      { path: '/wishlist', element: <WishlistPage /> },     // Wishlist page
      { path: '/login', element: <LoginPage /> },           // Login page
      { path: '/signup', element: <SignupPage /> },         // Signup page
    ],
  },
]);

// The main App component
function App() {
  // It provides the routing configuration to the application
  return <RouterProvider router={router} />;
}

// Export the App component as the default export of this file
export default App;