import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';

type NavLink = {
  name: string;
  to: string;
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolled]);

  const navLinks: NavLink[] = [
    { name: 'Home', to: 'home' },
    { name: 'About', to: 'about' },
    { name: 'Packages', to: 'packages' },
    { name: 'Contact', to: 'contact' },
  ];

  // Close mobile menu when route changes
  useEffect(() => {
    const handleRouteChange = () => setMobileMenuOpen(false);
    window.addEventListener('popstate', handleRouteChange);
    return () => window.removeEventListener('popstate', handleRouteChange);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 w-full z-[1000] transition-all duration-300 ${
        scrolled 
          ? 'bg-dark-primary/95 backdrop-blur-md shadow-xl py-3 border-b border-dark-surface-200/10' 
          : 'bg-dark-primary/95 backdrop-blur-md py-3 md:bg-transparent md:py-6 md:backdrop-blur-0'
      }`}
      style={{ WebkitTapHighlightColor: 'transparent' }}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center">
          <Link 
            to="home" 
            smooth={true} 
            duration={500} 
            className="text-2xl font-bold text-gold-400 flex-shrink-0 tracking-tight cursor-pointer hover:opacity-90 transition-opacity"
          >
            Borangi<span className="text-sapphire-400">ISP</span>
          </Link>
          
          {/* Desktop Navigation - Centered */}
          <div className="hidden md:flex justify-center flex-1">
            <div className="flex items-center space-x-1 bg-dark-surface-100/50 backdrop-blur-sm rounded-full px-4 py-2">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                spy={true}
                smooth={true}
                offset={link.name === 'Contact' ? 0 : -100}
                duration={500}
                className={`px-4 py-2 text-sm font-medium rounded-full transition-all cursor-pointer ${
                  link.name === 'Contact'
                    ? 'bg-gradient-to-r from-sapphire-500 to-emerald-500 text-white hover:shadow-lg hover:shadow-sapphire-500/30 transform hover:-translate-y-0.5'
                    : 'text-gray-300 hover:text-white hover:bg-dark-surface-200/50'
                }`}
              >
                {link.name}
              </Link>
            ))}
            </div>
          </div>

          {/* Spacer to balance the flex layout */}
          <div className="hidden md:block flex-shrink-0" style={{ width: '120px' }}></div>

          {/* Mobile menu button */}
          <div className="md:hidden ml-auto">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-sapphire-500 focus:ring-offset-2 focus:ring-offset-dark-primary"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              <div className="w-6 h-5 relative">
                <span 
                  className={`block absolute h-0.5 w-6 bg-current transform transition duration-300 ease-in-out ${
                    mobileMenuOpen ? 'rotate-45 translate-y-2' : '-translate-y-1'
                  }`}
                ></span>
                <span 
                  className={`block absolute h-0.5 w-6 bg-current transform transition duration-300 ease-in-out ${
                    mobileMenuOpen ? 'opacity-0' : 'opacity-100'
                  }`}
                ></span>
                <span 
                  className={`block absolute h-0.5 w-6 bg-current transform transition duration-300 ease-in-out ${
                    mobileMenuOpen ? '-rotate-45 -translate-y-2' : 'translate-y-1'
                  }`}
                ></span>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile menu overlay */}
        <div 
          className={`fixed inset-0 bg-black/70 backdrop-blur-sm z-[998] transition-opacity duration-300 md:hidden ${
            mobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          onClick={() => setMobileMenuOpen(false)}
        ></div>
        
        {/* Mobile menu */}
        <div 
          className={`fixed top-16 left-0 right-0 bg-dark-primary/95 backdrop-blur-lg border-t border-dark-surface-200/10 shadow-2xl z-[999] transform transition-all duration-300 ease-in-out md:hidden ${
            mobileMenuOpen ? 'translate-y-0' : '-translate-y-full'
          }`}
        >
          <div className="container mx-auto px-4 py-4">
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  spy={true}
                  smooth={true}
                  offset={link.name === 'Contact' ? 0 : -100}
                  duration={500}
                  className={`block px-6 py-4 text-lg font-medium rounded-xl transition-all transform hover:scale-[1.02] active:scale-100 ${
                    link.name === 'Contact'
                      ? 'bg-gradient-to-r from-sapphire-500 to-emerald-500 text-white text-center font-semibold shadow-lg shadow-sapphire-500/20'
                      : 'text-gray-200 hover:bg-dark-surface-200/30 active:bg-dark-surface-200/50'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              
              {/* Additional mobile-only contact info */}
              <div className="pt-4 mt-4 border-t border-dark-surface-200/10">
                <a 
                  href="tel:+254769702224" 
                  className="flex items-center justify-center px-6 py-3 bg-sapphire-500/10 text-sapphire-300 rounded-lg hover:bg-sapphire-500/20 transition-colors"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  +254 769 702 224
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
