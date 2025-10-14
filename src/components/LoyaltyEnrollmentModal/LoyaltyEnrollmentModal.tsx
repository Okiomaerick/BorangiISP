import { useState } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';

interface LoyaltyEnrollmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onEnroll: (email: string) => void;
}

const benefits = [
  '10% discount on all internet vouchers',
  'Exclusive promotional offers',
  'Priority customer support',
  'Free data bonuses on purchases',
  'Early access to new features',
  'Referral rewards program'
];

export default function LoyaltyEnrollmentModal({ isOpen, onClose, onEnroll }: LoyaltyEnrollmentModalProps) {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email.trim()) {
      setError('Please enter your email address');
      return;
    }
    
    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }
    
    setError('');
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      // In a real app, you would call onEnroll(email) here
      // and handle the response appropriately
      
      // For demo purposes, we'll just set the loyalty status in localStorage
      localStorage.setItem('loyaltyStatus', 'active');
      localStorage.setItem('loyaltyEmail', email);
      
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Notify parent component about successful enrollment
      if (onEnroll) {
        onEnroll(email);
      }
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 overflow-y-auto">
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative w-full max-w-4xl bg-gradient-to-br from-dark-surface-100 to-dark-surface-200 rounded-2xl overflow-hidden shadow-xl transform transition-all">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute right-4 top-4 text-gray-400 hover:text-white transition-colors z-10"
            aria-label="Close"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
          
          {isSuccess ? (
            <div className="p-12 text-center">
              <div className="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-emerald-500/20 mb-8">
                <svg className="h-12 w-12 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-3xl font-bold text-white mb-4">Welcome to Borangi Loyalty!</h3>
              <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
                Your enrollment is complete. Check your email for confirmation and start enjoying your benefits immediately!
              </p>
              <div className="bg-dark-surface-300/50 p-6 rounded-xl border border-gray-700 max-w-md mx-auto">
                <p className="text-gray-300 text-sm mb-6">
                  We've sent a verification link to <span className="font-semibold text-white">{email}</span>.
                  <br />
                  Please check your inbox and click the link to complete your enrollment.
                </p>
                <button
                  onClick={onClose}
                  className="w-full bg-gradient-to-r from-sapphire-500 to-emerald-500 text-white font-medium py-3 px-6 rounded-lg hover:opacity-90 transition-opacity"
                >
                  Got it, thanks!
                </button>
              </div>
            </div>
          ) : (
            <div className="grid md:grid-cols-2">
              {/* Left side - Benefits */}
              <div className="bg-gradient-to-br from-sapphire-900/30 to-emerald-900/30 p-8 md:p-10">
                <div className="mb-8">
                  <span className="inline-block bg-sapphire-500/20 text-sapphire-400 text-xs font-medium px-3 py-1.5 rounded-full mb-4">
                    Exclusive Benefits
                  </span>
                  <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                    Join Borangi Loyalty Program
                  </h2>
                  <p className="text-sapphire-100 text-lg mb-8">
                    Get 10% discount on all vouchers and exclusive rewards
                  </p>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-white font-medium text-lg mb-4">Member Benefits:</h3>
                    <ul className="space-y-4">
                      {benefits.map((benefit, index) => (
                        <li key={index} className="flex items-start">
                          <svg 
                            className="h-6 w-6 text-emerald-400 mr-3 mt-0.5 flex-shrink-0" 
                            fill="none" 
                            viewBox="0 0 24 24" 
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path 
                              strokeLinecap="round" 
                              strokeLinejoin="round" 
                              d="M5 13l4 4L19 7" 
                            />
                          </svg>
                          <span className="text-sapphire-100 text-base">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 bg-sapphire-900/30 rounded-xl p-5 border border-sapphire-800/50">
                    <div className="flex items-start">
                      <div className="flex-shrink-0 h-12 w-12 bg-sapphire-500/20 rounded-lg flex items-center justify-center text-sapphire-300 mr-4">
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="text-white font-medium text-lg">Get Started Today</h4>
                        <p className="text-sapphire-100 mt-1">
                          Join hundreds of satisfied customers enjoying exclusive benefits
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right side - Form */}
              <div className="p-8 md:p-10 bg-dark-surface-200">
                <div className="max-w-sm mx-auto">
                  <div className="text-center mb-8">
                    <h3 className="text-xl font-semibold text-white mb-3">Verified Customers Only</h3>
                    <p className="text-gray-400">
                      Enter the email address associated with your Borangi account.
                      <br />
                      Must match the email in your Borangi account system.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                        Email Address
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <svg className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                        </div>
                        <input
                          type="email"
                          id="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="block w-full pl-10 pr-3 py-3 bg-dark-surface-300 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-sapphire-500 focus:border-transparent"
                          placeholder="your@email.com"
                          disabled={isSubmitting}
                        />
                      </div>
                      {error && <p className="mt-2 text-sm text-red-400">{error}</p>}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-sapphire-500 to-emerald-500 text-white py-3.5 px-6 rounded-lg font-medium hover:opacity-90 transition-opacity disabled:opacity-70 flex items-center justify-center text-base"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Verifying...
                        </>
                      ) : 'Join Loyalty Program'}
                    </button>
                  </form>

                  <p className="mt-8 text-xs text-gray-500 text-center">
                    By joining, you agree to our{' '}
                    <a href="http://localhost:5174/terms" className="text-sapphire-400 hover:underline">Terms of Service</a> and{' '}
                    <a href="http://localhost:5174/privacy" className="text-sapphire-400 hover:underline">Privacy Policy</a>
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
