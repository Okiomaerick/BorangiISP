import { useState, useEffect } from 'react';

interface VoucherPurchaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (phoneNumber: string) => void;
  packageName: string;
  price: string;
}

export default function VoucherPurchaseModal({ 
  isOpen, 
  onClose, 
  onConfirm, 
  packageName, 
  price 
}: VoucherPurchaseModalProps) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    // Validate phone number
    const phoneRegex = /^(?:\+254|0)?[17]\d{8}$/;
    if (!phoneRegex.test(phoneNumber)) {
      setError('Please enter a valid Safaricom number (e.g., 0712345678 or +254712345678)');
      return;
    }
    
    setIsSubmitting(true);
    onConfirm(phoneNumber);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        {/* Background overlay */}
        <div 
          className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
          onClick={onClose}
        />

        {/* Modal content */}
        <div className="inline-block align-bottom bg-gradient-to-br from-dark-surface-100 to-dark-surface-200 rounded-2xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
          <div className="px-6 py-6 sm:p-8">
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-sapphire-500/20">
                <svg 
                  className="h-6 w-6 text-sapphire-400" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" 
                  />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-medium text-white">
                Purchase {packageName} Voucher
              </h3>
              <p className="mt-2 text-sm text-gray-300">
                Enter your Safaricom number to receive an M-Pesa payment request
              </p>
            </div>

            <form className="mt-6" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-1">
                  Phone Number
                </label>
                <div className="relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-gray-400 sm:text-sm">+254</span>
                  </div>
                  <input
                    type="tel"
                    name="phone"
                    id="phone"
                    className="bg-dark-surface-300 border border-gray-600 text-white text-sm rounded-lg focus:ring-2 focus:ring-sapphire-500 focus:border-sapphire-500 block w-full pl-16 p-2.5"
                    placeholder="712345678"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    autoComplete="tel"
                    autoFocus
                    disabled={isSubmitting}
                  />
                </div>
                {error && (
                  <p className="mt-1 text-sm text-red-400">{error}</p>
                )}
                <p className="mt-1 text-xs text-gray-400">
                  Example: 712345678 or 0712345678
                </p>
              </div>

              <div className="mt-6 bg-dark-surface-300/50 p-4 rounded-lg">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-300">Package:</span>
                  <span className="font-medium text-white">{packageName}</span>
                </div>
                <div className="flex justify-between text-sm mt-1">
                  <span className="text-gray-300">Amount:</span>
                  <span className="font-bold text-sapphire-400">KSh {price}</span>
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row-reverse gap-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex justify-center items-center px-4 py-2.5 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-gradient-to-r from-sapphire-500 to-cyan-500 hover:from-sapphire-600 hover:to-cyan-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sapphire-500 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Processing...
                    </>
                  ) : (
                    'Pay with M-Pesa'
                  )}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  disabled={isSubmitting}
                  className="w-full inline-flex justify-center px-4 py-2.5 text-sm font-medium text-gray-300 bg-transparent hover:bg-dark-surface-300 rounded-lg border border-gray-600 hover:border-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-dark-surface-200 disabled:opacity-50"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
          
          <div className="bg-dark-surface-300/50 px-6 py-3 text-center">
            <p className="text-xs text-gray-400">
              You'll receive an M-Pesa STK push to complete your purchase
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
