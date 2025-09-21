import { useState } from 'react';
import { motion } from 'framer-motion';

// Coverage areas in Nakuru and Laikipia
const COVERED_AREAS = [
  // Nakuru areas
  'Nakuru CBD', 'Milimani', 'Section 58', 'Prestige', 'Kiamunyi',
  'London', 'Kaptembwa', 'Rhonda', 'Mwariki', 'Bahati',
  'Lanet', 'Makutano', 'Shabab', 'Free Area', 'Menengai',
  'Kivumbini', 'Kwa Rhonda', 'Kiti', 'Kiamaina', 'Miti Mingi',
  
  // Laikipia areas
  'Nanyuki Town', 'Rumuruti', 'Nyahururu', 'Dol Dol', 'Mugie',
  'Segera', 'Ol Jabet', 'Timau', 'Naro Moru',
  'Mukogodo', 'Ngobit', 'Chumvi', 'Kinamba', 'Matanya',
  'Laikipia University', 'Karuga', 'Cherika', 'Nyumba Tatu', 
  'Tairi Mbili', 'Mamboleo'
];

const CoverageCheck = () => {
  const [location, setLocation] = useState('');
  const [isChecking, setIsChecking] = useState(false);
  const [result, setResult] = useState<{status: 'available' | 'unavailable' | 'coming-soon' | null; message: string} | null>(null);
  const [showAllAreas, setShowAllAreas] = useState(false);

  const checkCoverage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!location.trim()) return;
    
    setIsChecking(true);
    
    // Simulate API call
    setTimeout(() => {
      const normalizedLocation = location.trim().toLowerCase();
      const isCovered = COVERED_AREAS.some(area => 
        area.toLowerCase() === normalizedLocation
      );
      
      if (isCovered) {
        setResult({
          status: 'available',
          message: `Great news! Borangi WiFi is available in ${location.trim()}.`
        });
      } else {
        // 50% chance of 'coming soon' vs 'unavailable'
        const isComingSoon = Math.random() > 0.5;
        if (isComingSoon) {
          setResult({
            status: 'coming-soon',
            message: `Good news! We're expanding to ${location.trim()} soon. Leave your contact details to be notified when we launch in your area.`
          });
        } else {
          setResult({
            status: 'unavailable',
            message: `We're not currently in ${location.trim()}, but we're always expanding! Register your interest to help us prioritize new areas.`
          });
        }
      }
      
      setIsChecking(false);
    }, 1000);
  };

  return (
    <section id="coverage" className="py-16 bg-gradient-to-b from-dark-surface-900 to-dark-surface-800">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-sapphire-400 to-emerald-400 bg-clip-text text-transparent">
            Check Coverage in Your Area
          </h2>
          <p className="text-gray-300 mb-8 text-lg">
            Enter your estate or area to see if Borangi WiFi is available near you
          </p>
          
          <form onSubmit={checkCoverage} className="max-w-md mx-auto mb-12">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Enter your estate or area"
                className="flex-1 px-6 py-4 rounded-full bg-white/5 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sapphire-500"
                required
              />
              <button
                type="submit"
                disabled={isChecking}
                className="px-8 py-4 bg-gradient-to-r from-sapphire-500 to-emerald-500 text-white font-medium rounded-full hover:shadow-lg hover:shadow-sapphire-500/30 transition-all duration-300 transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isChecking ? 'Checking...' : 'Check Coverage'}
              </button>
            </div>
          </form>

          {result && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-6 rounded-2xl mt-8 text-left ${
                result.status === 'available' 
                  ? 'bg-emerald-900/30 border border-emerald-500/30' 
                  : result.status === 'coming-soon'
                    ? 'bg-amber-900/30 border border-amber-500/30'
                    : 'bg-red-900/30 border border-red-500/30'
              }`}
            >
              <h3 className="text-xl font-semibold mb-2">
                {result.status === 'available' ? '🎉 Coverage Available!' : 
                 result.status === 'coming-soon' ? '🚧 Coming Soon!' : 'ℹ️ Not Available Yet'}
              </h3>
              <p className="text-gray-200 mb-4">{result.message}</p>
              
              {(result.status === 'unavailable' || result.status === 'coming-soon') && (
                <button 
                  onClick={() => {
                    const contactSection = document.getElementById('contact');
                    if (contactSection) {
                      contactSection.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="px-6 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full text-sm font-medium transition-colors"
                >
                  Register Interest
                </button>
              )}
            </motion.div>
          )}

          <div className="mt-16">
            <h3 className="text-xl font-semibold mb-4 text-gray-200">Areas We Currently Serve</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {COVERED_AREAS.slice(0, showAllAreas ? COVERED_AREAS.length : 8).map((area, index) => (
                <div 
                  key={index}
                  className="px-4 py-2 bg-white/5 rounded-lg text-center text-gray-200 hover:bg-white/10 transition-colors"
                >
                  {area}
                </div>
              ))}
            </div>
            {!showAllAreas && COVERED_AREAS.length > 8 && (
              <button
                onClick={() => setShowAllAreas(true)}
                className="mt-4 text-sapphire-400 hover:text-sapphire-300 text-sm font-medium"
              >
                Show all {COVERED_AREAS.length} areas ▼
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoverageCheck;
