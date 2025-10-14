import { Link } from 'react-scroll';

type NavLink = {
  name: string;
  to: string;
};

type MobileNavProps = {
  isOpen: boolean;
  onClose: () => void;
  navLinks: NavLink[];
};

const MobileNav = ({ isOpen, onClose, navLinks }: MobileNavProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[999] md:hidden">
      {/* Overlay with fade in/out */}
      <div 
        className={`fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />
      
      {/* Mobile menu container with slide in/out */}
      <div 
        className={`fixed top-0 right-0 bottom-0 w-4/5 max-w-sm bg-dark-surface-100/95 backdrop-blur-lg shadow-2xl z-[1000] transform transition-transform duration-300 ease-in-out flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Main menu"
      >
        {/* Close button */}
        <div className="flex justify-end p-4 border-b border-dark-surface-200/10">
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 transition-colors duration-200"
            aria-label="Close menu"
          >
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        {/* Navigation links */}
        <nav className="flex-1 overflow-y-auto p-6">
          <ul className="space-y-4">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  spy={true}
                  smooth={true}
                  offset={-80}
                  duration={500}
                  className={`block px-6 py-4 text-lg font-medium rounded-xl transition-all transform hover:scale-[1.02] active:scale-100 ${
                    link.name === 'Contact'
                      ? 'bg-gradient-to-r from-sapphire-500 to-emerald-500 text-white text-center font-semibold shadow-lg shadow-sapphire-500/20'
                      : 'text-gray-200 hover:bg-dark-surface-200/20 active:bg-dark-surface-200/30'
                  }`}
                  onClick={onClose}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
          
          {/* Additional mobile contact info */}
          <div className="mt-8 pt-6 border-t border-dark-surface-200/10">
            <a 
              href="tel:+254769702224" 
              className="flex items-center justify-center px-6 py-3 bg-sapphire-500/10 text-sapphire-300 rounded-lg hover:bg-sapphire-500/20 transition-colors"
            >
              <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call Us
            </a>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default MobileNav;
