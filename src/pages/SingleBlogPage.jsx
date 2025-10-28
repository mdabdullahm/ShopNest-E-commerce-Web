// Import necessary libraries, components, and data
import React from 'react';
import { useParams, Link } from 'react-router-dom'; // Hooks for routing
import { blogPosts } from '../data/blogs'; // Demo blog data
import { FaFacebookF, FaTwitter, FaLinkedinIn } from 'react-icons/fa'; // Social media icons

// The SingleBlogPage component
const SingleBlogPage = () => {
  // Get the 'id' parameter from the URL (e.g., /blog/1)
  const { id } = useParams();
  
  // Find the specific blog post from the data array based on the id
  const post = blogPosts.find(p => p.id === parseInt(id));

  // If the post is not found, display a "Not Found" message
  if (!post) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <h2 className="text-3xl font-bold">Post not found!</h2>
        <Link to="/blog" className="mt-4 inline-block text-indigo-600 hover:underline">
          ← Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white">
      {/* Post Header: Displays the featured image, title, and meta info */}
      <header className="relative h-96">
        <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="text-center text-white p-4 max-w-4xl mx-auto">
            <span className="text-lg font-semibold uppercase tracking-wider">{post.category}</span>
            <h1 className="text-4xl md:text-5xl font-extrabold mt-2">{post.title}</h1>
            <p className="mt-4 text-gray-300">By {post.author} on {post.date}</p>
          </div>
        </div>
      </header>
      
      {/* Post Content: Renders the main body of the blog post */}
      <article className="container mx-auto px-4 py-16 max-w-4xl">
        {/*
          Using `dangerouslySetInnerHTML` to render HTML content from the data file.
          This is necessary because the content includes HTML tags like <h2>, <p>, etc.
          The `prose` class from Tailwind Typography plugin styles this content automatically.
        */}
        <div 
          className="prose lg:prose-xl mx-auto"
          dangerouslySetInnerHTML={{ __html: post.content }} 
        />
        
        {/* Share Section: Social media sharing links */}
        <div className="mt-12 text-center border-t pt-8">
          <h3 className="font-bold text-lg text-gray-800">Share This Post</h3>
          <div className="flex justify-center gap-6 mt-4 text-2xl">
            <a href={`https://www.facebook.com/sharer/sharer.php?u=${window.location.href}`} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-600 transition-colors">
              <FaFacebookF />
            </a>
            <a href={`https://twitter.com/intent/tweet?url=${window.location.href}&text=${post.title}`} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-sky-500 transition-colors">
              <FaTwitter />
            </a>
            <a href={`https://www.linkedin.com/shareArticle?mini=true&url=${window.location.href}&title=${post.title}`} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-700 transition-colors">
              <FaLinkedinIn />
            </a>
          </div>
        </div>
        
        {/* Comments Section (Placeholder) */}
        <div className="mt-16 border-t pt-8">
          <h3 className="text-2xl font-bold mb-4">Comments</h3>
          <p className="text-gray-600">Comments functionality will be implemented here.</p>
        </div>
      </article>
    </div>
  );
};

// Export the component for use in routing
export default SingleBlogPage;