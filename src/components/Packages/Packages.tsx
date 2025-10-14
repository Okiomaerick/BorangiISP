import { motion, AnimatePresence } from 'framer-motion';
import { useState, useCallback } from 'react';
import VoucherPurchaseModal from '../VoucherPurchaseModal/VoucherPurchaseModal';
import CustomVoucherDialog from '../CustomVoucherDialog/CustomVoucherDialog';
import LoyaltyEnrollmentModal from '../LoyaltyEnrollmentModal/LoyaltyEnrollmentModal';



interface Package {
  name: string;
  speed: string;
  price: string;
  priceNote?: string;
  features: string[];
  popular: boolean;
  cta: string;
  speedDetails: string;
  id?: string;
  type?: string;
}

const Packages = () => {
  const [activeTab, setActiveTab] = useState<'pppoe' | 'hotspot'>('hotspot');
  const [showVoucherModal, setShowVoucherModal] = useState(false);
  const [showCustomVoucherDialog, setShowCustomVoucherDialog] = useState(false);
  const [showLoyaltyModal, setShowLoyaltyModal] = useState(false);
  const [selectedVoucher, setSelectedVoucher] = useState<Package | null>(null);
  const [customVoucherData, setCustomVoucherData] = useState<{ amount: string; duration: string } | null>(null);

  const handleVoucherPurchase = useCallback((pkg: Package) => {
    if (pkg.name === 'Custom Voucher') {
      setShowCustomVoucherDialog(true);
    } else {
      setSelectedVoucher(pkg);
      setShowVoucherModal(true);
    }
  }, []);

  const handleCustomVoucherSubmit = useCallback((amount?: string, duration?: string) => {
    if (amount && duration) {
      setCustomVoucherData({ amount, duration });
      setSelectedVoucher({
        name: `Custom Voucher (${duration})`,
        price: amount,
        type: 'voucher',
        speed: 'Flexible',
        features: [
          `Custom amount: KSh ${amount}`,
          `Validity: ${duration}`,
          'Instant activation'
        ],
        cta: 'Purchase',
        priceNote: 'one-time',
        speedDetails: 'Custom speed based on amount',
        popular: false
      });
      setShowVoucherModal(true);
    }
    setShowCustomVoucherDialog(false);
  }, []);

  const handleVoucherConfirm = useCallback(async (phoneNumber: string) => {
    if (!selectedVoucher) return;
    
    // Format phone number to 254 format for Safaricom
    const formattedPhone = phoneNumber.startsWith('0') 
      ? '254' + phoneNumber.substring(1) 
      : phoneNumber.startsWith('+254') 
        ? phoneNumber.substring(1)
        : phoneNumber;
    
    try {
      // In a real implementation, you would make an API call here to initiate STK push
      /*
      const response = await fetch('/api/initiate-stk-push', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phoneNumber: formattedPhone,
          amount: selectedVoucher.price.replace(/,/g, ''), // Remove commas from price
          accountReference: `VOUCHER-${selectedVoucher.id || selectedVoucher.name.toUpperCase()}`,
          description: `Borangi Internet Voucher: ${selectedVoucher.name}`
        })
      });
      
      const data = await response.json();
      if (!data.success) {
        throw new Error(data.message || 'Failed to initiate payment');
      }
      */
      
      // Show success message
      alert(`Payment of KSh ${selectedVoucher.price} for ${selectedVoucher.name} has been initiated.\n\nPlease check your phone to complete the M-Pesa payment.`);
      setShowVoucherModal(false);
      setSelectedVoucher(null);
    } catch (error) {
      console.error('Payment error:', error);
      alert('An error occurred while processing your payment. Please try again.');
    }
  }, [selectedVoucher]);

  const handlePackageSelect = (pkg: any) => {
    // Check if this is a voucher purchase
    if (pkg.type === 'voucher') {
      handleVoucherPurchase(pkg);
      return; // Exit early for voucher purchases
    }
    
    // For non-voucher packages, proceed with the original contact form flow
    const packageData = {
      id: pkg.id || pkg.name.toLowerCase(),
      name: pkg.name,
      speed: pkg.speed,
      price: pkg.price,
      type: pkg.type || activeTab,
      description: `${pkg.name} - ${pkg.speed} at KSh ${pkg.price}${pkg.priceNote || ''}`
    };
    
    // Store the selected package in local storage
    localStorage.setItem('selectedPackage', JSON.stringify(packageData));
    
    // Scroll to contact form smoothly
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
      
      // Small delay to ensure the scroll completes before triggering the storage event
      setTimeout(() => {
        // Trigger storage event to update the contact form
        window.dispatchEvent(new Event('storage'));
      }, 300);
    } else {
      // Fallback in case the contact section isn't found
      window.dispatchEvent(new Event('storage'));
    }
  };

  const pppoePackages: Package[] = [
    {
      id: 'starter',
      name: 'Starter',
      speed: '10Mbps',
      speedDetails: 'Perfect for light browsing and email',
      price: '2,000',
      priceNote: '/month',
      features: [
        'Up to 10Mbps download speed',
        'Truly unlimited data',
        'Basic HD streaming',
        'Email & web browsing',
        '24/7 customer support',
        'No throttling',
        'Free installation'
      ],
      popular: false,
      cta: 'Get Started',
      type: 'pppoe'
    },
    {
      id: 'home',
      name: 'Home',
      speed: '30Mbps',
      speedDetails: 'Ideal for families and remote work',
      price: '4,500',
      priceNote: '/month',
      features: [
        'Up to 30Mbps download speed',
        'Truly unlimited data',
        '4K UHD streaming',
        'Online gaming ready',
        '24/7 priority support',
        'No throttling',
        'Free installation',
        'WiFi router included'
      ],
      popular: true,
      cta: 'Choose Plan',
      type: 'pppoe'
    },
    {
      id: 'pro',
      name: 'Pro',
      speed: '50 Mbps',
      speedDetails: 'For power users and large households',
      price: '7,500',
      priceNote: '/month',
      features: [
        'Up to 50Mbps download speed',
        'Truly unlimited data',
        '4K streaming on multiple devices',
        'Lag-free gaming',
        '24/7 VIP support',
        'Free premium installation',
        'Advanced Wi-Fi 6 router',
        'No contract',
        'Priority bandwidth'
      ],
      popular: false,
      cta: 'Go Pro',
      type: 'pppoe'
    },
    {
      name: 'Business',
      speed: '100+ Mbps',
      speedDetails: 'Enterprise-grade solutions',
      price: 'Custom',
      priceNote: 'tailored pricing',
      features: [
        '100Mbps+ dedicated speed',
        'Unmetered data',
        'Enterprise-grade security',
        '99.99% uptime SLA',
        '24/7 dedicated support',
        'Free site survey',
        'Advanced networking',
        'Custom solutions',
        'Priority service'
      ],
      popular: false,
      cta: 'Contact Sales',
      type: 'pppoe'
    }
  ];

  const hotspotPackages: Package[] = [
    {
      name: 'Access',
      speed: '5M/6M',
      speedDetails: 'Basic internet access',
      price: '12',
      priceNote: 'Ksh',
      features: [
        '2 Hours validity',
        '1 Device connection',
        'Basic browsing',
        'Email & messaging',
        'Social media access',
        'Ideal for quick tasks'
      ],
      popular: false,
      cta: 'Get Started',
      type: 'hotspot'
    },
    {
      name: 'Standard Connect',
      speed: '10M/10M',
      speedDetails: 'Faster speeds for better experience',
      price: '22',
      priceNote: 'Ksh',
      features: [
        '3 Hours validity',
        '1 Device connection',
        'Smooth browsing',
        'HD video streaming',
        'Social media & email',
        'Great for short sessions'
      ],
      popular: true,
      cta: 'Choose Plan',
      type: 'hotspot'
    },
    {
      name: 'Daily Elite',
      speed: '8M/8M',
      speedDetails: 'Full day premium access',
      price: '49',
      priceNote: 'Ksh',
      features: [
        '24 Hours validity',
        '1 Device connection',
        'Reliable speeds',
        'HD streaming capable',
        'Work & entertainment',
        'Perfect for daily use'
      ],
      popular: false,
      cta: 'Go Daily',
      type: 'hotspot'
    },
    {
      name: 'Weekly Elite',
      speed: '8M/8M',
      speedDetails: 'Week-long premium access',
      price: '249',
      priceNote: 'Ksh',
      features: [
        '7 Days validity',
        '1 Device connection',
        'Consistent speeds',
        'HD streaming',
        'Work from anywhere',
        'Best weekly deal'
      ],
      popular: false,
      cta: 'Get Weekly',
      type: 'hotspot'
    },
  ];

  const packages = activeTab === 'pppoe' ? pppoePackages : hotspotPackages;

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

// Handle loyalty program enrollment
const handleLoyaltyEnrollment = () => {
  setShowLoyaltyModal(true);
};

return (
  <>
    <VoucherPurchaseModal
      isOpen={showVoucherModal}
      onClose={() => setShowVoucherModal(false)}
      onConfirm={handleVoucherConfirm}
      packageName={selectedVoucher?.name || ''}
      price={selectedVoucher?.price || ''}
      isCustomVoucher={selectedVoucher?.name?.startsWith('Custom Voucher')}
      duration={customVoucherData?.duration}
      onJoinLoyalty={handleLoyaltyEnrollment}
    />
    
    <CustomVoucherDialog
      isOpen={showCustomVoucherDialog}
      onClose={handleCustomVoucherSubmit}
    />
    
    <LoyaltyEnrollmentModal
      isOpen={showLoyaltyModal}
      onClose={() => setShowLoyaltyModal(false)}
      onEnroll={(email) => {
        console.log('Enrolling email:', email);
        // In a real app, you would handle the enrollment here
      }}
    />
    
    <section id="packages" className="py-24 bg-gradient-to-b from-dark-primary to-dark-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center bg-dark-surface-200/30 backdrop-blur-sm text-sapphire-400 text-sm font-medium px-4 py-2 rounded-full mb-6 border border-sapphire-500/20 shadow-lg">
            <span className="relative flex h-2 w-2 mr-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sapphire-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-sapphire-500"></span>
            </span>
            Our Plans
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-dark-text-primary mb-6">
            Simple, Transparent <span className="text-transparent bg-clip-text bg-gradient-to-r from-sapphire-400 to-emerald-400">Pricing</span>
          </h2>
          <p className="text-xl text-dark-text-secondary mb-8">
            Choose the perfect plan for your needs. All plans include unlimited data and 24/7 support.
          </p>
          
          {/* Package Type Tabs */}
          <div className="inline-flex p-1 bg-dark-surface-200/20 rounded-xl mb-12">
            <button
              onClick={() => setActiveTab('pppoe')}
              className={`px-6 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === 'pppoe'
                  ? 'bg-gradient-to-r from-sapphire-600 to-emerald-600 text-white shadow-lg'
                  : 'text-dark-text-secondary hover:text-white'
              }`}
            >
              Home & Business (PPPoE)
            </button>
            <button
              onClick={() => setActiveTab('hotspot')}
              className={`px-6 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === 'hotspot'
                  ? 'bg-gradient-to-r from-sapphire-600 to-emerald-600 text-white shadow-lg'
                  : 'text-dark-text-secondary hover:text-white'
              }`}
            >
              Hotspot & Events
            </button>
          </div>
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="mb-8"
            >
              <h3 className="text-2xl font-semibold text-dark-text-primary mb-2">
                {activeTab === 'pppoe' ? 'Home & Business Internet' : 'Hotspot & Event Internet'}
              </h3>
              <p className="text-dark-text-secondary">
                {activeTab === 'pppoe'
                  ? 'Reliable, high-speed internet for your home or business with our PPPoE connections.'
                  : 'Flexible, on-the-go internet access for daily use and special events.'}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {packages.map((pkg, index) => (
            <motion.div 
              key={index}
              variants={item}
              className={`relative bg-dark-surface-100/80 backdrop-blur-sm rounded-2xl overflow-hidden h-full flex flex-col transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${pkg.popular ? 'border-2 border-gold-400' : 'border border-gray-700'}`}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-gold-500 to-amber-500 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg z-20">
                  MOST POPULAR
                </div>
              )}
              <div className="p-8 flex-1 flex flex-col">
                <div className="mb-6">
                  <h3 className={`text-2xl font-bold mb-2 ${
                    pkg.popular 
                      ? 'text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-amber-400' 
                      : 'text-gray-50'
                  }`}>
                    {pkg.name}
                  </h3>
                  <p className="text-gray-200 text-sm">{pkg.speedDetails}</p>
                  <div className="flex items-baseline mb-2">
                    <p className="text-4xl font-bold text-gray-50">
                      KSh {pkg.price}
                      <span className="text-sm font-normal text-gray-300">{pkg.priceNote}</span>
                    </p>
                  </div>
                  <p className="text-2xl font-bold text-gray-50">{pkg.speed}</p>
                </div>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <svg className="h-5 w-5 text-emerald-400 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-200">{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto">
                  <button
                    onClick={() => handlePackageSelect(pkg)}
                    className={`w-full py-3 px-6 rounded-lg font-medium transition-all duration-300 ${
                      pkg.popular 
                        ? 'bg-gradient-to-r from-gold-500 to-amber-500 text-white hover:shadow-lg hover:shadow-gold-500/30 transform hover:-translate-y-0.5' 
                        : 'bg-sapphire-600 text-white hover:bg-sapphire-700 hover:shadow-lg hover:shadow-sapphire-500/20'
                    }`}
                  >
                    {pkg.cta}
                  </button>
                  {pkg.popular && (
                    <p className="text-xs text-center text-gray-200 mt-3">
                      No hidden fees. Cancel anytime.
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
        <div className="mt-16 text-center" data-aos="fade-up" data-aos-delay="200">
          <div className="inline-flex items-center px-6 py-3 bg-sapphire-500/10 backdrop-blur-sm rounded-full border border-sapphire-500/20 mb-12">
            <svg className="h-5 w-5 text-sapphire-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span className="text-sapphire-200 font-medium">All plans include our 30-day money-back guarantee</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="p-6 bg-dark-surface-200/40 backdrop-blur-sm rounded-xl border border-dark-surface-200/30 hover:border-sapphire-500/30 transition-all duration-200">
              <div className="w-14 h-14 bg-sapphire-500/20 rounded-xl flex items-center justify-center mb-4">
                <svg className="h-7 w-7 text-sapphire-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Secure & Private</h3>
              <p className="text-gray-300 leading-relaxed">Military-grade encryption to keep your data safe and secure at all times.</p>
            </div>
            
            <div className="p-6 bg-dark-surface-200/40 backdrop-blur-sm rounded-xl border border-dark-surface-200/30 hover:border-emerald-500/30 transition-all duration-200">
              <div className="w-14 h-14 bg-emerald-500/20 rounded-xl flex items-center justify-center mb-4">
                <svg className="h-7 w-7 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">99.9% Uptime</h3>
              <p className="text-gray-300 leading-relaxed">Our reliable network ensures you stay connected when it matters most.</p>
            </div>
            
            <div className="p-6 bg-dark-surface-200/40 backdrop-blur-sm rounded-xl border border-dark-surface-200/30 hover:border-amber-500/30 transition-all duration-200">
              <div className="w-14 h-14 bg-amber-500/20 rounded-xl flex items-center justify-center mb-4">
                <svg className="h-7 w-7 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">No Throttling</h3>
              <p className="text-gray-300 leading-relaxed">Truly unlimited data with no speed caps or hidden limits.</p>
            </div>
          </div>
        </div>

        {/* Internet Vouchers Section */}
        <motion.div 
          variants={item}
          className="col-span-full mt-12"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-semibold text-dark-text-primary dark:text-white mb-2">
              Internet Vouchers
            </h3>
            <p className="text-dark-text-secondary dark:text-gray-300">
              Purchase instant internet vouchers for flexible, on-the-go access
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {hotspotPackages.map((pkg, index) => (
              <motion.div
                key={`voucher-${index}`}
                variants={item}
                className="relative bg-dark-surface-100/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 hover:border-sapphire-500/30 transition-all duration-300"
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-sapphire-600 text-white text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                    MOST POPULAR
                  </div>
                )}
                <div className="text-center">
                  <h4 className="text-lg font-semibold text-gray-50 mb-1">
                    {pkg.name}
                  </h4>
                  <p className="text-sapphire-300 text-sm mb-2">{pkg.speedDetails}</p>
                  <div className="space-y-1">
                    <div className="text-2xl font-bold text-white">
                      KSh {pkg.price}
                      <span className="text-sm font-normal text-gray-300 ml-1">
                        {pkg.priceNote}
                      </span>
                    </div>
                    <div className="text-sm text-emerald-400">
                      <span className="font-medium">Loyalty Price:</span> KSh {Math.round(Number(pkg.price) * 0.9)}
                      <span className="text-xs text-emerald-300 ml-1">(10% off)</span>
                    </div>
                  </div>
                  <ul className="text-left text-sm text-gray-300 space-y-2 my-4 min-h-[120px]">
                    {pkg.features.slice(0, 3).map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <svg className="h-4 w-4 text-sapphire-400 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => handlePackageSelect({
                      ...pkg,
                      type: 'voucher',
                      cta: 'Buy Voucher'
                    })}
                    className={`w-full mt-4 py-2 px-4 rounded-lg font-medium transition-colors ${
                      pkg.popular 
                        ? 'bg-gradient-to-r from-sapphire-500 to-cyan-500 text-white hover:from-sapphire-600 hover:to-cyan-600' 
                        : 'bg-sapphire-600 text-white hover:bg-sapphire-700'
                    }`}
                  >
                    Buy Voucher
                  </button>
                </div>
              </motion.div>
            ))}
            
            {/* Custom Amount Voucher */}
            <motion.div
              variants={item}
              className="bg-dark-surface-100/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 hover:border-emerald-500/30 transition-all duration-300 flex flex-col"
            >
              <div className="text-center flex-grow">
                <div className="w-12 h-12 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="h-6 w-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </div>
                <h4 className="text-lg font-semibold text-gray-50 mb-2">
                  Custom Voucher
                </h4>
                <p className="text-gray-300 text-sm mb-4">
                  Need a different amount or duration? Get a custom voucher tailored to your needs.
                </p>
              </div>
              <button
                onClick={() => handleVoucherPurchase({
                  name: 'Custom Voucher',
                  price: 'Custom',
                  type: 'voucher',
                  speed: 'Flexible',
                  features: [
                    'Custom amount based on your needs',
                    'Flexible duration',
                    'Instant activation'
                  ],
                  cta: 'Request Voucher',
                  priceNote: 'custom pricing',
                  speedDetails: 'Custom speed based on amount',
                  popular: false
                })}
                className="w-full mt-auto bg-gradient-to-r from-emerald-500 to-teal-500 text-white py-2 px-4 rounded-lg font-medium hover:from-emerald-600 hover:to-teal-600 transition-colors"
              >
                Request Custom Voucher
              </button>
            </motion.div>
          </div>
          {/* Borangi Loyalty Program Section */}
          <motion.div 
            variants={item}
            className="col-span-full mt-16 bg-gradient-to-r from-sapphire-600/20 to-emerald-600/20 backdrop-blur-sm rounded-2xl p-8 border border-sapphire-500/30"
          >
            <div className="text-center mb-6">
              <div className="inline-flex items-center px-4 py-2 bg-amber-500/20 rounded-full border border-amber-500/30 mb-4">
                <svg className="h-5 w-5 text-amber-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-amber-200 font-medium">Exclusive Benefits</span>
              </div>
              <h3 className="text-2xl font-semibold text-white mb-2">
                Join Borangi Loyalty Program
              </h3>
              <p className="text-gray-200">
                Get 10% discount on all vouchers and exclusive rewards
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {/* Loyalty Benefits */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-white mb-3">Member Benefits:</h4>
                {[
                  '10% discount on all internet vouchers',
                  'Exclusive promotional offers',
                  'Priority customer support',
                  'Free data bonuses on purchases',
                  'Early access to new features',
                  'Referral rewards program'
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start">
                    <svg className="h-5 w-5 text-emerald-400 mr-3 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-200">{benefit}</span>
                  </div>
                ))}
              </div>

              {/* Enrollment CTA */}
              <div className="bg-dark-surface-200/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
                <h4 className="text-lg font-semibold text-white mb-4">Get Started Today</h4>
                <p className="text-gray-200 text-sm mb-4">
                  Join hundreds of satisfied customers enjoying exclusive benefits
                </p>
                <button
                  onClick={handleLoyaltyEnrollment}
                  className="w-full bg-gradient-to-r from-amber-500 to-yellow-500 text-white py-3 px-6 rounded-lg font-medium hover:shadow-lg hover:shadow-amber-500/30 transition-all duration-300"
                >
                  Enroll in Loyalty Program
                </button>
                <p className="text-sm text-gray-400 text-center mt-4">
                  <span className="text-amber-300 font-semibold">Verified Customers Only</span>
                  <br />
                  Enter the email address associated with your Borangi account.
                  <br />
                  <span className="text-sapphire-300 text-xs">
                    Must match the email in your Borangi account system.
                  </span>
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
    </>
  );
};

export default Packages;
