import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import MobileNav from '../MobileNav/MobileNav';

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
    <div className="relative z-50">
      <nav 
        className={`fixed top-0 left-0 right-0 w-full transition-all duration-300 ${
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
                offset={-100}
                duration={500}
                className={`relative px-5 py-2.5 text-sm font-medium rounded-full transition-all duration-300 cursor-pointer group overflow-hidden ${
                  link.name === 'Contact'
                    ? 'bg-gradient-to-r from-sapphire-500 to-emerald-500 text-white hover:shadow-lg hover:shadow-sapphire-500/30 hover:-translate-y-0.5 hover:scale-105'
                    : 'text-white hover:bg-dark-surface-200/30'
                }`}
              >
                <span className="relative z-10">{link.name}</span>
                {/* Animated underline effect for non-contact links */}
                {link.name !== 'Contact' && (
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-sapphire-400 to-emerald-400 transition-all duration-300 group-hover:w-full"></span>
                )}
                {/* Hover shine effect */}
                <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -skew-x-12 -translate-x-full group-hover:translate-x-full"></span>
              </Link>
            ))}
            </div>
          </div>

          {/* Spacer to balance the flex layout */}
          <div className="hidden md:block flex-shrink-0" style={{ width: '120px' }}></div>

          {/* Mobile menu button - Enhanced for better visibility */}
          <div className="md:hidden ml-auto">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-sapphire-500 focus:ring-offset-2 focus:ring-offset-dark-primary bg-white/10 hover:bg-white/20 transition-all duration-200"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              <div className="w-6 h-5 relative flex flex-col justify-between">
                <span 
                  className={`block h-0.5 w-6 bg-white transform transition-all duration-300 ease-in-out ${
                    mobileMenuOpen ? 'rotate-45 translate-y-2.5' : ''
                  }`}
                />
                <span 
                  className={`block h-0.5 w-6 bg-white transform transition-opacity duration-300 ease-in-out ${
                    mobileMenuOpen ? 'opacity-0' : 'opacity-100'
                  }`}
                />
                <span 
                  className={`block h-0.5 w-6 bg-white transform transition-all duration-300 ease-in-out ${
                    mobileMenuOpen ? '-rotate-45 -translate-y-2.5' : ''
                  }`}
                />
              </div>
            </button>
          </div>
        </div>


        </div>
      </nav>
      
      {/* Mobile Navigation */}
      <MobileNav 
        isOpen={mobileMenuOpen} 
        onClose={() => {
          setMobileMenuOpen(false);
          // Focus management - return focus to the menu button when menu closes
          const menuButton = document.querySelector('button[aria-label*="menu"]') as HTMLElement;
          if (menuButton) menuButton.focus();
        }}
        navLinks={navLinks}
      />
    </div>
  );
};

export default Navbar;
