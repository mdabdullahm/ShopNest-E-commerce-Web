// Import necessary libraries, hooks, and data
import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { blogPosts } from '../data/blogs';

// Reusable component for displaying a single blog post card
const BlogPostCard = ({ post }) => (
  <div className="bg-white rounded-lg shadow-md overflow-hidden group flex flex-col">
    <Link to={`/blog/${post.id}`} className="block overflow-hidden">
      <img 
        src={post.image} 
        alt={post.title} 
        className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110" 
      />
    </Link>
    <div className="p-6 flex flex-col flex-grow">
      <span className="text-sm font-semibold text-orange-500 uppercase">{post.category}</span>
      <h3 className="mt-2 text-xl font-bold text-gray-800 flex-grow group-hover:text-indigo-600 transition-colors">{post.title}</h3>
      <p className="mt-2 text-gray-600 text-sm flex-grow">{post.excerpt}</p>
      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="flex justify-between items-center text-xs text-gray-500">
          <span>By {post.author} • {post.date}</span>
          <Link to={`/blog/${post.id}`} className="font-semibold text-indigo-600 hover:underline">
            Read More →
          </Link>
        </div>
      </div>
    </div>
  </div>
);

// Reusable component for the blog sidebar
const Sidebar = ({ categories, onSearch }) => (
  <aside className="lg:w-1/4 w-full space-y-8">
    {/* Search Bar Widget */}
    <div>
      <h3 className="font-bold text-xl mb-4 text-gray-800">Search</h3>
      <div className="relative">
        <input 
          type="text" 
          placeholder="Search articles..." 
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>
    </div>
    {/* Categories Widget */}
    <div>
      <h3 className="font-bold text-xl mb-4 text-gray-800">Categories</h3>
      <ul className="space-y-2">
        {categories.map(cat => <li key={cat}><a href="#" className="text-gray-600 hover:text-indigo-600">{cat}</a></li>)}
      </ul>
    </div>
    {/* Recent Posts Widget */}
    <div>
      <h3 className="font-bold text-xl mb-4 text-gray-800">Recent Posts</h3>
      <ul className="space-y-4">
        {blogPosts.slice(0, 3).map(post => (
          <li key={post.id} className="flex items-center gap-4">
            <img src={post.image} alt={post.title} className="w-16 h-16 object-cover rounded-lg" />
            <div>
              <Link to={`/blog/${post.id}`} className="font-semibold text-sm hover:text-indigo-600">{post.title}</Link>
              <p className="text-xs text-gray-500">{post.date}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </aside>
);

// The main BlogPage component
const BlogPage = () => {
  // State for search term and current page number
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6; // Number of posts to show per page

  // Memoized search/filter logic to improve performance
  const filteredPosts = useMemo(() => 
    blogPosts.filter(post => 
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
    ), [searchTerm]);

  // Pagination logic to calculate which posts to display
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  // Memoized list of unique categories
  const allCategories = useMemo(() => [...new Set(blogPosts.map(p => p.category))], []);

  return (
    <div className="bg-gray-50">
      {/* Hero Banner for the Blog page */}
      <section className="relative h-96 flex items-center justify-center">
        <img src="https://images.unsplash.com/photo-1457369804613-52c61a468e7d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" alt="Library of books" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black bg-opacity-60"></div>
        <div className="relative z-10 text-center text-white p-4">
          <h1 className="text-5xl md:text-6xl font-extrabold drop-shadow-lg">Our Blog</h1>
          <p className="mt-4 text-lg text-gray-200 max-w-2xl mx-auto">
            Insights, trends, and stories from the ShopNest team. Your daily dose of inspiration.
          </p>
        </div>
      </section>

      {/* Main content area with a two-column layout */}
      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Main content: Blog posts and pagination */}
          <main className="lg:w-3/4 w-full">
            {currentPosts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {currentPosts.map(post => <BlogPostCard key={post.id} post={post} />)}
              </div>
            ) : (
              <div className="text-center py-16">
                <h3 className="text-2xl font-semibold text-gray-700">No Posts Found</h3>
                <p className="text-gray-500 mt-2">Try a different search term.</p>
              </div>
            )}
            
            {/* Pagination controls */}
            {totalPages > 1 && (
              <div className="mt-12 flex justify-center items-center gap-2">
                <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="px-4 py-2 bg-white rounded-lg shadow disabled:opacity-50">
                  Previous
                </button>
                <span className="text-gray-600">Page {currentPage} of {totalPages}</span>
                <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="px-4 py-2 bg-white rounded-lg shadow disabled:opacity-50">
                  Next
                </button>
              </div>
            )}
          </main>
          
          {/* Sidebar */}
          <Sidebar categories={allCategories} onSearch={setSearchTerm} />
        </div>
      </div>
    </div>
  );
};

export default BlogPage;