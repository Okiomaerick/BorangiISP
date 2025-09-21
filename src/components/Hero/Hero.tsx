import React, { useEffect, useState } from 'react';
import { Link } from 'react-scroll';
import attributeImage from '../../assets/attribute.avif';

// Helper function for number animation
const animateValue = (start: number, end: number, duration: number, setValue: (value: number) => void) => {
  const range = end - start;
  const minFrameTime = 30; // 30fps
  const totalFrames = Math.round(duration / minFrameTime);
  let frame = 0;
  
  const counter = setInterval(() => {
    frame++;
    const progress = frame / totalFrames;
    const currentValue = Math.floor(start + (range * progress));
    
    if (progress >= 1) {
      clearInterval(counter);
      setValue(end);
    } else {
      setValue(currentValue);
    }
  }, minFrameTime);
};

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-br from-dark-primary via-dark-secondary to-dark-primary pt-32 pb-24 md:pt-40 md:pb-36">
      {/* Animated gradient background */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-sapphire-500/10 via-transparent to-transparent w-full h-full"></div>
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-gradient-to-br from-sapphire-500/20 to-emerald-500/10 rounded-full mix-blend-soft-light filter blur-3xl animate-blob"></div>
        <div className="absolute top-1/3 -right-20 w-96 h-96 bg-gradient-to-br from-gold-500/10 to-sapphire-500/20 rounded-full mix-blend-soft-light filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-20 left-1/3 w-96 h-96 bg-gradient-to-br from-emerald-500/10 to-gold-500/10 rounded-full mix-blend-soft-light filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center">
          <div className="lg:w-1/2 mb-16 lg:mb-0" data-aos="fade-right">
            <span className="inline-flex items-center bg-white/20 backdrop-blur-sm text-amber-300 text-sm font-medium px-4 py-2 rounded-full mb-6 border border-amber-400/30 shadow-lg">
              <span className="relative flex h-2 w-2 mr-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
              </span>
              <span className="text-gray-50 font-semibold">🚀 Supercharged Internet</span>
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-50 leading-tight mb-6">
              Next-Generation{' '}
              <span className="bg-gradient-to-r from-sapphire-300 to-emerald-300 bg-clip-text text-transparent">
                Internet
              </span>{' '}
              for Everyone
            </h1>
            
            <p className="text-xl text-gray-100 mb-10 max-w-lg leading-relaxed font-light">
              Experience lightning-fast, reliable internet with Borangi ISP. Stream, game, and work without limits on our premium network.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link
                to="contact"
                smooth={true}
                duration={500}
                className="px-8 py-3.5 bg-sapphire-600 hover:bg-sapphire-700 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-200 flex items-center group"
              >
                <span>Get Started</span>
                <svg className="w-4 h-4 ml-2.5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
              <Link
                to="packages"
                smooth={true}
                duration={500}
                className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-medium rounded-lg border border-white/20 transition-all duration-200 flex items-center group"
              >
                <span>View Plans</span>
                <svg className="w-4 h-4 ml-2.5 transition-transform group-hover:translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </Link>
            </div>
            
            {/* Stats */}
            <div className="mt-12 grid grid-cols-2 gap-8 sm:grid-cols-3">
              <div className="text-center">
                <div className="text-3xl font-bold text-gold-400 mb-1">99.9%</div>
                <div className="text-sm text-dark-text-muted uppercase tracking-wider">Uptime</div>
              </div>
              
              <div className="text-center">
                <div className="text-3xl font-bold text-gold-400 mb-1">
                  <LiveCounter end={1000} duration={2000} />+
                </div>
                <div className="text-sm text-dark-text-muted uppercase tracking-wider">Customers</div>
              </div>
              
              <div className="text-center">
                <div className="text-3xl font-bold text-gold-400 mb-1">24/7</div>
                <div className="text-sm text-dark-text-muted uppercase tracking-wider">Support</div>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2 relative mt-16 lg:mt-0" data-aos="fade-left">
            <div className="relative max-w-lg mx-auto">
              {/* Glow effect */}
              <div className="absolute -inset-4 bg-sapphire-500/20 rounded-2xl blur-2xl -z-10"></div>
              
              {/* Main illustration */}
              <div className="relative z-10 bg-gradient-to-br from-dark-surface-200 to-dark-surface-300 p-1 rounded-2xl shadow-2xl border border-dark-surface-200/20 overflow-hidden">
                <div className="relative w-full h-full">
                  <img
                    src={attributeImage}
                    alt="High-speed internet connectivity"
                    className="w-full h-auto max-h-[500px] object-cover transform transition-all duration-700 hover:scale-105"
                  />
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-sapphire-500/10 to-transparent rounded-full filter blur-xl animate-float"></div>
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-gradient-to-br from-gold-500/10 to-transparent rounded-full filter blur-xl animate-float animation-delay-2000"></div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-primary to-transparent z-10"></div>
      
      {/* Animated scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
        <div className="animate-bounce flex flex-col items-center">
          <span className="text-sm text-dark-text-muted mb-2">Scroll Down</span>
          <svg className="w-6 h-6 text-sapphire-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
};

// Live Counter Component
const LiveCounter: React.FC<{ end: number; duration: number }> = ({ end, duration }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const start = Math.floor(end * 0.7); // Start from 70% of the target
    animateValue(start, end, duration, setCount);
  }, [end, duration]);

  return <>{count.toLocaleString()}</>;
};

export default Hero;
