import { motion as Motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.js';

const LoginPromptModal = () => {
  const { isLoginPromptOpen, closeLoginPrompt } = useAuth();

  return (
    <AnimatePresence>
      {isLoginPromptOpen && (
        <Motion.div
          className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0" onClick={closeLoginPrompt}></div>
          
          <Motion.div
            className="relative w-full max-w-md bg-white rounded-2xl shadow-xl p-8 text-center"
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            <h2 className="text-2xl font-bold text-gray-800">Please Login to Continue</h2>
            <p className="mt-2 text-gray-600">
              To add items to your cart or wishlist, you need to be logged in.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-4">
              <Link to="/login" onClick={closeLoginPrompt} className="w-full bg-indigo-600 text-white font-bold py-3 rounded-lg hover:bg-indigo-700 transition-colors">
                Login
              </Link>
              <Link to="/signup" onClick={closeLoginPrompt} className="w-full bg-gray-200 text-gray-800 font-bold py-3 rounded-lg hover:bg-gray-300 transition-colors">
                Sign Up
              </Link>
            </div>
            <button onClick={closeLoginPrompt} className="mt-4 text-sm text-gray-500 hover:underline">
              Continue as Guest
            </button>
          </Motion.div>
        </Motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoginPromptModal;