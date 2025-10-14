import { useEffect, useState, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpIcon } from '@heroicons/react/24/solid';

export default function ScrollToTop() {
  const { pathname } = useLocation();
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleScroll = useCallback(() => {
    const scrolled = window.scrollY;
    const windowHeight = window.innerHeight;
    const documentHeight = Math.max(
      document.body.scrollHeight,
      document.body.offsetHeight,
      document.documentElement.clientHeight,
      document.documentElement.scrollHeight,
      document.documentElement.offsetHeight
    ) - windowHeight;
    
    // Calculate scroll progress (0 to 1)
    const progress = documentHeight > 0 ? Math.min(scrolled / documentHeight, 1) : 0;
    setScrollProgress(progress);
    
    // Show button as soon as user starts scrolling down
    setIsVisible(scrolled > 50); // Show after scrolling 50px
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    // Scroll to top when path changes
    window.scrollTo(0, 0);
    
    // Add scroll event listener
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [pathname, handleScroll]);

  return (
    <>
      {/* Modern text-based scroll to top button */}
      <AnimatePresence>
        {isVisible && (
          <motion.button
            onClick={scrollToTop}
            className="fixed left-1/2 -translate-x-1/2 md:left-auto md:right-8 md:translate-x-0 bottom-8 px-5 py-2 bg-dark-secondary/90 backdrop-blur-md text-sm font-medium text-gray-200 border border-gray-700/50 rounded-full shadow-lg shadow-black/20 hover:shadow-primary/20 transition-all duration-300 z-40 flex items-center space-x-3 group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            whileHover={{ 
              scale: 1.03,
              backgroundColor: 'rgba(30, 41, 59, 0.95)',
              borderColor: 'rgba(59, 130, 246, 0.5)',
              color: '#60a5fa'
            }}
            whileTap={{ scale: 0.98 }}
            aria-label="Scroll to top"
          >
            <span className="relative">
              <span className="flex items-center text-gray-300 group-hover:text-primary-light transition-colors">
                <span className="block group-hover:hidden">Back to top</span>
                <span className="hidden group-hover:flex items-center">
                  <ArrowUpIcon className="w-3.5 h-3.5 mr-1.5" />
                  Scroll to top
                </span>
              </span>
            </span>
            <span className="w-px h-4 bg-gray-700 group-hover:bg-primary/40 transition-colors"></span>
            <span className="text-xs font-medium text-blue-300 group-hover:text-blue-200 transition-colors">
              {Math.round(scrollProgress * 100)}%
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
