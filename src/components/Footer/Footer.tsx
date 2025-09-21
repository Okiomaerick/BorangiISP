import { Link, useLocation, useNavigate } from 'react-router-dom';

const Footer = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();

  const handleQuickLinkClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    const [basePath, hash] = path.split('#');
    
    // Reset scroll position immediately
    window.scrollTo(0, 0);
    
    if (location.pathname !== basePath) {
      // Navigate to the new page
      navigate(path, { 
        replace: true,
        state: { from: location.pathname }
      });
    } else if (hash) {
      // If already on the page, scroll to the section
      const element = document.getElementById(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };
  
  return (
    <footer className="relative bg-gradient-to-b from-dark-primary to-dark-secondary pt-20 pb-12 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 -left-40 w-80 h-80 bg-gradient-to-r from-sapphire-500/20 to-transparent rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-40 w-80 h-80 bg-gradient-to-l from-gold-500/10 to-transparent rounded-full filter blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div className="mb-8 md:mb-0">
            <h3 className="text-2xl font-bold mb-6 text-white flex items-center">
              <span className="bg-gradient-to-r from-sapphire-400 to-emerald-400 bg-clip-text text-transparent">
                Borangi
              </span>
              <span className="ml-2 text-white">ISP</span>
            </h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Delivering lightning-fast, reliable internet connectivity to homes and businesses across Kenya with premium service and unmatched support.
            </p>
            <div className="mb-6 p-4 bg-dark-surface-200/20 rounded-lg border-l-4 border-sapphire-400">
              <p className="text-sm italic text-gray-200">
                <span className="font-semibold text-sapphire-300">B</span>etter <span className="font-semibold text-sapphire-300">O</span>nline <span className="font-semibold text-sapphire-300">R</span>esources <span className="font-semibold text-sapphire-300">A</span>nd <span className="font-semibold text-sapphire-300">N</span>ext <span className="font-semibold text-sapphire-300">G</span>eneration <span className="font-semibold text-sapphire-300">I</span>nternet
              </p>
              <div className="mt-4">
                <a 
                  href="https://borangi.co.ke" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sapphire-300 hover:text-white font-medium transition-colors flex items-center"
                >
                  Visit Main Website
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>
            <div className="flex space-x-4">
              {[
                { 
                  name: 'x',
                  icon: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z',
                  url: 'https://x.com/borangiuser'
                },
                { 
                  name: 'instagram',
                  icon: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z',
                  url: 'https://instagram.com/borangi254'
                }
              ].map((social) => (
                <a 
                  key={social.name}
                  href={social.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={`w-10 h-10 flex items-center justify-center rounded-lg backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 ${social.name === 'x' ? 'bg-black hover:bg-gray-900' : 'bg-gradient-to-br from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700'}`}
                  aria-label={`Follow us on ${social.name}`}
                >
                  <span className="sr-only">{social.name}</span>
                  <svg 
                    className="h-5 w-5 text-white" 
                    fill="currentColor" 
                    viewBox="0 0 24 24"
                    style={social.name === 'x' ? { fill: 'white' } : {}}
                  >
                    <path d={social.icon} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white relative pb-2">
              Quick Links
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-gradient-to-r from-sapphire-400 to-emerald-400"></span>
            </h4>
            <ul className="space-y-3">
              {[
                { name: 'Home', to: '/#hero' },
                { name: 'About Us', to: '/#about' },
                { name: 'Packages', to: '/#packages' },
                { name: 'Contact', to: '/#contact' },
                { name: 'Coverage Map', to: '/#coverage' },
                { name: 'FAQ', to: '/#faq' }
              ].map((item) => (
                <li key={item.name}>
                  <a 
                    href={item.to}
                    className="text-gray-300 hover:text-sapphire-300 transition-colors duration-300 flex items-center group cursor-pointer"
                    onClick={(e) => handleQuickLinkClick(e, item.to)}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-sapphire-500 mr-3 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-3 text-white relative pb-2">
              Our Services
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-gradient-to-r from-sapphire-400 to-emerald-400"></span>
            </h4>
            <p className="text-sm text-gray-400 mb-4">
              Visit our main website for complete service details
            </p>
            <ul className="space-y-3">
              {[
                'Home Internet',
                'Business Internet',
                'Dedicated Fiber',
                'WiFi Solutions',
                'IP Telephony',
                'Managed Services'
              ].map((service) => (
                <li key={service} className="flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-sapphire-500 mr-3 opacity-70"></span>
                  <span className="text-gray-400">{service}</span>
                </li>
              ))}
            </ul>
            <a 
              href="https://www.borangi.co.ke" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center mt-4 text-sapphire-300 hover:text-sapphire-200 text-sm font-medium transition-colors"
            >
              Learn more on our website
              <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
          
          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white relative pb-2">
              Contact Us
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-gradient-to-r from-sapphire-400 to-emerald-400"></span>
            </h4>
            <address className="not-italic space-y-4">
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-8 h-8 rounded-full bg-sapphire-500/10 flex items-center justify-center">
                    <svg className="h-4 w-4 text-sapphire-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                </div>
                <div className="ml-3">
                  <p className="text-gray-200">Nakuru, Nakuru West</p>
                  <p className="text-gray-400 text-sm mt-1">Kenya</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-8 h-8 rounded-full bg-sapphire-500/10 flex items-center justify-center">
                    <svg className="h-4 w-4 text-sapphire-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                </div>
                <div className="ml-3">
                  <a href="tel:+254769702224" className="text-gray-200 hover:text-sapphire-300 transition-colors">
                    +254 769 702 224
                  </a>
                  <p className="text-gray-400 text-sm mt-1">Mon-Sat, 8am-6pm</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-8 h-8 rounded-full bg-sapphire-500/10 flex items-center justify-center">
                    <svg className="h-4 w-4 text-sapphire-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                </div>
                <div className="ml-3">
                  <a href="mailto:info@borangi.co.ke" className="text-gray-200 hover:text-sapphire-300 transition-colors">
                    info@borangi.co.ke
                  </a>
                  <p className="text-gray-400 text-sm mt-1">We'll respond within 24 hours</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-8 h-8 rounded-full bg-sapphire-500/10 flex items-center justify-center">
                    <svg className="h-4 w-4 text-sapphire-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
                <div className="ml-3">
                  <p className="text-gray-200">Support Hours</p>
                  <p className="text-gray-400 text-sm mt-1">24/7 Technical Support</p>
                </div>
              </div>
              <div className="flex items-center mb-3">
                <svg className="h-5 w-5 text-primary mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:+254769702224" className="text-gray-400 hover:text-white transition-colors">+254 769 702 224</a>
              </div>
              <div className="flex items-center">
                <svg className="h-5 w-5 text-primary mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:borangiuser@gmail.com" className="text-gray-400 hover:text-white transition-colors">borangiuser@gmail.com</a>
              </div>
            </address>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              &copy; {currentYear} Borangi ISP. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link to="/privacy" className="text-gray-400 hover:text-white text-sm transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="text-gray-400 hover:text-white text-sm transition-colors">Terms of Service</Link>
              <Link to="/sitemap" className="text-gray-400 hover:text-white text-sm transition-colors">Sitemap</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
