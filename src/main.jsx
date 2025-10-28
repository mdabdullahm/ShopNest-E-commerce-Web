// Import core libraries from React
import React from 'react';
import ReactDOM from 'react-dom/client';

// Import the root App component
import App from './App.jsx';

// Import global styles, including Tailwind CSS
import './index.css';

// Create the React root and render the App component into the DOM
ReactDOM.createRoot(document.getElementById('root')).render(
  // StrictMode helps find potential problems in the app during development
  <React.StrictMode>
    <App />
  </React.StrictMode>
);