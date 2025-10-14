import { motion } from "framer-motion";
import { useState, useEffect } from 'react';

type SubmitStatus = {
  success: boolean;
  message: string;
} | null;

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    area: '',
    packageType: 'pppoe',
    packageId: '',
    subject: 'Inquiry about internet packages',
    message: ''
  });

  // State for selected packages in dropdowns
  const [selectedPppoePackage, setSelectedPppoePackage] = useState('');
  const [selectedHotspotPackage, setSelectedHotspotPackage] = useState('');

  // Load selected package from local storage when component mounts or when storage changes
  useEffect(() => {
    const handleStorageChange = () => {
      const selectedPackage = localStorage.getItem('selectedPackage');
      if (selectedPackage) {
        try {
          const pkg = JSON.parse(selectedPackage);
          const packageId = pkg.id || pkg.name.toLowerCase();
          const packageDescription = pkg.description || `${pkg.name} (${pkg.speed})`;
          
          // Update form data
          setFormData(prev => ({
            ...prev,
            packageType: pkg.type || 'pppoe',
            packageId: packageId,
            area: pkg.area || '',
            subject: `Inquiry about ${pkg.name} package`,
            message: `Hello,\n\nI am interested in the ${packageDescription} package.\n\nPlease contact me with more details.`
          }));
          
          // Auto-select the package in the dropdown
          if (pkg.type === 'pppoe') {
            setSelectedPppoePackage(packageId);
          } else if (pkg.type === 'hotspot') {
            setSelectedHotspotPackage(packageId);
          }
          
          // Force UI update
          setTimeout(() => {
            const selectElement = document.querySelector('select[name="packageId"]') as HTMLSelectElement;
            if (selectElement) {
              selectElement.value = packageId;
              // Trigger change event
              const event = new Event('change', { bubbles: true });
              selectElement.dispatchEvent(event);
            }
          }, 100);
          
          // Clear the selection from storage after processing
          localStorage.removeItem('selectedPackage');
          
        } catch (error) {
          console.error('Error parsing selected package:', error);
        }
      }
    };

    // Initial load
    handleStorageChange();
    
    // Listen for storage changes (in case of multiple tabs or dynamic updates)
    window.addEventListener('storage', handleStorageChange);
    
    // Cleanup
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      // Clear the selected package from local storage
      localStorage.removeItem('selectedPackage');
    };
  }, []);

  const pppoePackages = [
    { id: 'starter', name: 'Starter - 10Mbps' },
    { id: 'home', name: 'Home - 30Mbps' },
    { id: 'pro', name: 'Pro - 50Mbps' },
    { id: 'business', name: 'Business - 100Mbps' },
  ];

  const hotspotPackages = [
    { id: 'daily', name: 'Daily - 2GB' },
    { id: 'weekly', name: 'Weekly - 7GB' },
    { id: 'monthly-standard', name: 'Monthly Standard - 30GB' },
    { id: 'monthly-premium', name: 'Monthly Premium - 60GB' },
  ];

  const currentPackages = formData.packageType === 'pppoe' ? pppoePackages : hotspotPackages;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Prepare the data for Formspree
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('email', formData.email);
      formDataToSend.append('area', formData.area);
      formDataToSend.append('packageType', formData.packageType);
      formDataToSend.append('packageId', formData.packageId);
      formDataToSend.append('subject', formData.subject);
      formDataToSend.append('message', formData.message);
      
      // Submit to Formspree
      const response = await fetch('https://formspree.io/f/xzzjknjb', {
        method: 'POST',
        body: formDataToSend,
        headers: {
          'Accept': 'application/json'
        },
      });
      
      if (response.ok) {
        // Reset form
        setFormData({
          name: '',
          email: '',
          area: '',
          packageType: 'pppoe',
          packageId: '',
          subject: 'Inquiry about internet packages',
          message: ''
        });
        
        setSelectedPppoePackage('');
        setSelectedHotspotPackage('');
        
        // Show success message
        setSubmitStatus({ 
          success: true, 
          message: 'Thank you for your inquiry! We will get back to you soon.' 
        });
      } else {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to submit form');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus({ 
        success: false, 
        message: 'There was an error submitting your form. Please try again or contact support.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 overflow-hidden bg-gradient-to-br from-dark-primary to-dark-secondary">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 -right-40 w-80 h-80 bg-gradient-to-l from-sapphire-500/20 to-transparent rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-1/4 -left-40 w-80 h-80 bg-gradient-to-r from-gold-500/10 to-transparent rounded-full filter blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-50 mb-6">
            Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-sapphire-300 to-emerald-300">Touch</span>
          </h2>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            Have questions or ready to get started? Our team is here to help you with any inquiries.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto bg-white/5 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-white/10 shadow-2xl"
        >
          <form 
            action="https://formspree.io/f/xzzjknjb"
            method="POST"
            onSubmit={handleSubmit} 
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full p-4 bg-white/5 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-sapphire-500 focus:border-transparent"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full p-4 bg-white/5 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-sapphire-500 focus:border-transparent"
                  placeholder="your.email@example.com"
                />
              </div>
              <div>
                <label htmlFor="area" className="block text-sm font-medium text-gray-300 mb-2">
                  Your Area/Estate *
                </label>
                <input
                  type="text"
                  id="area"
                  name="area"
                  value={formData.area}
                  onChange={handleChange}
                  required
                  className="w-full p-4 bg-white/5 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-sapphire-500 focus:border-transparent"
                  placeholder="E.g. Nakuru CBD, Nanyuki Town, etc."
                  list="area-suggestions"
                />
                <datalist id="area-suggestions">
                  {[
                    // Nakuru areas
                    'Nakuru CBD', 'Milimani', 'Section 58', 'Prestige', 'Kiamunyi',
                    'London', 'Kaptembwa', 'Rhonda', 'Mwariki', 'Bahati',
                    // Laikipia areas
                    'Nanyuki Town', 'Rumuruti', 'Nyahururu', 'Dol Dol', 'Mugie'
                  ].map((area) => (
                    <option key={area} value={area} />
                  ))}
                </datalist>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="packageType" className="block text-sm font-medium text-gray-100 mb-2">Package Type *</label>
                <select
                  id="packageType"
                  name="packageType"
                  value={formData.packageType}
                  onChange={handleChange}
                  className="w-full p-4 bg-white/5 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-sapphire-500 focus:border-transparent appearance-none"
                >
                  <option value="pppoe">PPPoE (Home/Office)</option>
                  <option value="hotspot">Hotspot (Prepaid)</option>
                </select>
              </div>
              <div>
                <label htmlFor="packageId" className="block text-sm font-medium text-gray-100 mb-2">Select Package *</label>
                <select
                  id="packageId"
                  name="packageId"
                  value={formData.packageType === 'pppoe' ? selectedPppoePackage : selectedHotspotPackage}
                  onChange={(e) => {
                    const selectedValue = e.target.value;
                    if (formData.packageType === 'pppoe') {
                      setSelectedPppoePackage(selectedValue);
                    } else {
                      setSelectedHotspotPackage(selectedValue);
                    }
                    setFormData(prev => ({ ...prev, packageId: selectedValue }));
                  }}
                  className="w-full p-4 bg-white/5 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-sapphire-500 focus:border-transparent appearance-none"
                  required
                >
                  <option value="">-- Select a package --</option>
                  {currentPackages.map((pkg) => (
                    <option key={pkg.id} value={pkg.id}>
                      {pkg.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-gray-100 mb-2">Subject</label>
              <input 
                type="text" 
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full p-4 bg-white/5 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-sapphire-500 focus:border-transparent"
                placeholder="Subject of your message"
              />
            </div>
            
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-100 mb-2">Your Message *</label>
              <textarea 
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder={`I'm interested in the ${formData.packageId ? currentPackages.find(p => p.id === formData.packageId)?.name : 'selected package'}. `} 
                rows={5}
                required
                className="w-full p-4 bg-white/5 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-sapphire-500 focus:border-transparent"
              />
            </div>
            
            <div className="pt-2">
              <div className="space-y-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 px-6 bg-gradient-to-r from-sapphire-500 to-emerald-500 text-white font-medium rounded-lg hover:shadow-lg hover:shadow-sapphire-500/30 transition-all duration-300 transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </>
                  ) : 'Send Message'}
                </button>
                
                {submitStatus && (
                  <div className={`p-4 rounded-lg text-sm ${
                    submitStatus.success 
                      ? 'bg-emerald-900/30 text-emerald-400 border border-emerald-500/30' 
                      : 'bg-red-900/30 text-red-400 border border-red-500/30'
                  }`}>
                    {submitStatus.message}
                  </div>
                )}
              </div>
            </div>
          </form>
          
          <div className="mt-12 pt-8 border-t border-gray-800">
            <h3 className="text-xl font-medium text-white mb-6">Contact Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-start">
                <div className="bg-sapphire-500/10 p-3 rounded-lg mr-4">
                  <svg className="w-6 h-6 text-sapphire-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-gray-300 font-medium mb-1">Our Location</h4>
                  <p className="text-gray-400">Nakuru West, Nakuru, Kenya</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-sapphire-500/10 p-3 rounded-lg mr-4">
                  <svg className="w-6 h-6 text-sapphire-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-gray-300 font-medium mb-1">Phone Number</h4>
                  <p className="text-gray-400">+254 769 702 224</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-sapphire-500/10 p-3 rounded-lg mr-4">
                  <svg className="w-6 h-6 text-sapphire-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-gray-300 font-medium mb-1">Email Address</h4>
                  <p className="text-gray-400">info@borangi.co.ke</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
