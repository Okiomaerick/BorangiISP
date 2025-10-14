import { useState, useEffect } from 'react';

interface CustomVoucherDialogProps {
  isOpen: boolean;
  onClose: (amount?: string, duration?: string) => void;
  initialAmount?: string;
  initialDuration?: string;
  step?: 'amount' | 'duration';
}

export default function CustomVoucherDialog({
  isOpen,
  onClose,
  initialAmount = '',
  initialDuration = '',
  step = 'amount',
}: CustomVoucherDialogProps) {
  const [amount, setAmount] = useState(initialAmount);
  const [duration, setDuration] = useState(initialDuration);
  const [currentStep, setCurrentStep] = useState(step);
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

  const handleAmountSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
      setError('Please enter a valid amount greater than 0');
      return;
    }
    setCurrentStep('duration');
    setError('');
  };

  const handleDurationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!duration) {
      setError('Please enter a duration');
      return;
    }
    onClose(amount, duration);
  };

  const handleBack = () => {
    if (currentStep === 'duration') {
      setCurrentStep('amount');
      setError('');
    } else {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div 
          className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
          onClick={() => onClose()}
        />

        <div className="inline-block align-bottom bg-gradient-to-br from-dark-surface-100 to-dark-surface-200 rounded-2xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-md w-full">
          <div className="px-6 py-6 sm:p-8">
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-sapphire-500/20 mb-4">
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
              
              <h3 className="text-xl font-semibold text-white mb-2">
                {currentStep === 'amount' ? 'Enter Voucher Amount' : 'Enter Validity Duration'}
              </h3>
              <p className="text-sm text-gray-300 mb-6">
                {currentStep === 'amount' 
                  ? 'How much would you like to pay for your custom voucher?'
                  : 'How long should this voucher be valid for?'}
              </p>
            </div>

            {currentStep === 'amount' ? (
              <form onSubmit={handleAmountSubmit}>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-white font-medium">KSh</span>
                  </div>
                  <input
                    type="number"
                    className="bg-black border-2 border-white text-white text-lg rounded-lg block w-full pl-16 p-4"
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    autoFocus
                    style={{
                      color: 'white',
                      WebkitTextFillColor: 'white',
                      caretColor: 'white'
                    }}
                  />
                </div>
                {error && (
                  <p className="mt-2 text-sm text-red-400">{error}</p>
                )}
                <div className="mt-6 flex flex-col sm:flex-row-reverse gap-3">
                  <button
                    type="submit"
                    className="w-full inline-flex justify-center items-center px-4 py-3 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-gradient-to-r from-sapphire-500 to-cyan-500 hover:from-sapphire-600 hover:to-cyan-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sapphire-500"
                  >
                    Continue to Duration
                    <svg className="ml-2 -mr-1 h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={handleBack}
                    className="w-full inline-flex justify-center px-4 py-3 text-sm font-medium text-gray-300 bg-transparent hover:bg-dark-surface-300 rounded-lg border border-gray-600 hover:border-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-dark-surface-200"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleDurationSubmit}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Duration (e.g., 1 hour, 1 day, 1 week)
                    </label>
                  </div>
                  <div className="relative">
                    <input
                      type="text"
                      className="bg-black border-2 border-white text-white text-lg rounded-lg block w-full p-4"
                      placeholder="e.g., 1 week"
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      autoFocus
                      style={{
                        color: 'white',
                        WebkitTextFillColor: 'white',
                        caretColor: 'white'
                      }}
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2 mt-2">
                    {['1 hour', '1 day', '1 week'].map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setDuration(option)}
                        className={`px-3 py-2 text-sm rounded-md ${
                          duration === option
                            ? 'bg-sapphire-500 text-white'
                            : 'bg-dark-surface-300 text-gray-200 hover:bg-dark-surface-400'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                  {error && (
                    <p className="mt-2 text-sm text-red-400">{error}</p>
                  )}
                </div>
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="w-full inline-flex justify-center items-center px-4 py-3 text-sm font-medium text-gray-300 bg-transparent hover:bg-dark-surface-300 rounded-lg border border-gray-600 hover:border-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-dark-surface-200"
                  >
                    <svg className="-ml-1 mr-2 h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M9.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L7.414 9H15a1 1 0 110 2H7.414l2.293 2.293a1 1 0 010 1.414z" clipRule="evenodd" />
                    </svg>
                    Back
                  </button>
                  <button
                    type="submit"
                    className="w-full inline-flex justify-center items-center px-4 py-3 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-gradient-to-r from-sapphire-500 to-cyan-500 hover:from-sapphire-600 hover:to-cyan-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sapphire-500"
                  >
                    Continue to Payment
                    <svg className="ml-2 -mr-1 h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
