import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';

const SiteMap = () => {
  const navigate = useNavigate();
  
  const handleBackToHome = () => {
    // Navigate to home
    navigate('/');
    // Scroll to top after navigation
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-dark-primary text-gray-100 py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-dark-surface p-8 rounded-xl shadow-2xl border border-dark-surface-200/20"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-center mb-8 text-gold-400">
            Sitemap
          </h1>
          
          <p className="mb-8 text-gray-300 text-center">
            Navigate through our website easily using the links below
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Main Navigation */}
            <div className="bg-dark-surface-100/20 p-6 rounded-lg">
              <h2 className="text-xl font-semibold text-sapphire-300 mb-4 border-b border-sapphire-500/30 pb-2">
                Main Navigation
              </h2>
              <ul className="space-y-3">
                <li>
                  <Link 
                    to="/" 
                    onClick={() => window.scrollTo(0, 0)}
                    className="text-gray-300 hover:text-gold-400 transition-colors flex items-center"
                  >
                    <span className="mr-2">→</span> Home
                  </Link>
                </li>
                <li>
                  <a 
                    href="#about" 
                    className="text-gray-300 hover:text-gold-400 transition-colors flex items-center"
                  >
                    <span className="mr-2">→</span> About Us
                  </a>
                </li>
                <li>
                  <a 
                    href="#packages" 
                    className="text-gray-300 hover:text-gold-400 transition-colors flex items-center"
                  >
                    <span className="mr-2">→</span> Internet Packages
                  </a>
                </li>
                <li>
                  <a 
                    href="#contact" 
                    className="text-gray-300 hover:text-gold-400 transition-colors flex items-center"
                  >
                    <span className="mr-2">→</span> Contact Us
                  </a>
                </li>
              </ul>
            </div>

            {/* Legal Pages */}
            <div className="bg-dark-surface-100/20 p-6 rounded-lg">
              <h2 className="text-xl font-semibold text-sapphire-300 mb-4 border-b border-sapphire-500/30 pb-2">
                Legal
              </h2>
              <ul className="space-y-3">
                <li>
                  <Link 
                    to="/terms" 
                    className="text-gray-300 hover:text-gold-400 transition-colors flex items-center"
                  >
                    <span className="mr-2">→</span> Terms of Service
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/privacy" 
                    className="text-gray-300 hover:text-gold-400 transition-colors flex items-center"
                  >
                    <span className="mr-2">→</span> Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/sitemap" 
                    className="text-gray-300 text-gold-400 font-medium flex items-center"
                  >
                    <span className="mr-2">→</span> Sitemap
                  </Link>
                </li>
              </ul>
            </div>

            {/* Internet Packages */}
            <div className="bg-dark-surface-100/20 p-6 rounded-lg">
              <h2 className="text-xl font-semibold text-sapphire-300 mb-4 border-b border-sapphire-500/30 pb-2">
                Internet Packages
              </h2>
              <h3 className="text-lg font-medium text-gray-200 mb-2">PPPoE</h3>
              <ul className="space-y-2 mb-4">
                <li className="text-gray-300 hover:text-gold-400 transition-colors flex items-center">
                  <span className="mr-2">•</span> Starter (10Mbps)
                </li>
                <li className="text-gray-300 hover:text-gold-400 transition-colors flex items-center">
                  <span className="mr-2">•</span> Home (20Mbps)
                </li>
                <li className="text-gray-300 hover:text-gold-400 transition-colors flex items-center">
                  <span className="mr-2">•</span> Pro (30Mbps)
                </li>
                <li className="text-gray-300 hover:text-gold-400 transition-colors flex items-center">
                  <span className="mr-2">•</span> Business (50Mbps+)
                </li>
              </ul>
              <h3 className="text-lg font-medium text-gray-200 mb-2">Hotspot</h3>
              <ul className="space-y-2">
                <li className="text-gray-300 hover:text-gold-400 transition-colors flex items-center">
                  <span className="mr-2">•</span> Daily Plans
                </li>
                <li className="text-gray-300 hover:text-gold-400 transition-colors flex items-center">
                  <span className="mr-2">•</span> Weekly Plans
                </li>
                <li className="text-gray-300 hover:text-gold-400 transition-colors flex items-center">
                  <span className="mr-2">•</span> Monthly Plans
                </li>
              </ul>
            </div>

            {/* Contact Information */}
            <div className="bg-dark-surface-100/20 p-6 rounded-lg">
              <h2 className="text-xl font-semibold text-sapphire-300 mb-4 border-b border-sapphire-500/30 pb-2">
                Contact Us
              </h2>
              <div className="space-y-3">
                <div className="flex items-start">
                  <svg className="w-5 h-5 text-gold-400 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="text-gray-300">Nakuru, Nakuru West, Kenya</span>
                </div>
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-gold-400 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <a href="tel:0769702224" className="text-gray-300 hover:text-gold-400 transition-colors">0769 702 224</a>
                </div>
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-gold-400 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <a href="mailto:info@borangi.co.ke" className="text-gray-300 hover:text-gold-400 transition-colors">info@borangi.co.ke</a>
                </div>
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-gold-400 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-gray-300">Mon-Sat, 8am-6pm</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <button
              onClick={handleBackToHome}
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-sapphire-500 to-emerald-500 text-white font-medium rounded-full hover:opacity-90 transition-opacity"
            >
              Back to Home
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SiteMap;
