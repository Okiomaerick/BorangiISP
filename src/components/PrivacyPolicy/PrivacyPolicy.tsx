import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const PrivacyPolicy = () => {
  const navigate = useNavigate();
  
  const handleBackToHome = () => {
    // Navigate to home
    navigate('/');
    // Scroll to top after navigation
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-dark-primary text-gray-100 py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-dark-surface p-8 rounded-xl shadow-2xl border border-dark-surface-200/20"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-center mb-8 text-gold-400">
            Privacy Policy
          </h1>
          
          <p className="mb-8 text-gray-300 text-center">
            Last Updated: September 21, 2025
          </p>

          <div className="space-y-6 text-gray-200">
            <div className="border-b border-dark-surface-200/10 pb-6">
              <h2 className="text-xl font-semibold text-sapphire-300 mb-3">1. Introduction</h2>
              <p className="mb-4">
                Welcome to Borangi ISP. We are committed to protecting your personal information and your right to privacy. 
                This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website 
                or use our services.
              </p>
            </div>

            <div className="border-b border-dark-surface-200/10 pb-6">
              <h2 className="text-xl font-semibold text-sapphire-300 mb-3">2. Information We Collect</h2>
              <p className="mb-2">We collect personal information that you voluntarily provide to us when you:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Register for an account</li>
                <li>Subscribe to our services</li>
                <li>Contact us with inquiries</li>
                <li>Use our website or services</li>
              </ul>
            </div>

            <div className="border-b border-dark-surface-200/10 pb-6">
              <h2 className="text-xl font-semibold text-sapphire-300 mb-3">3. How We Use Your Information</h2>
              <p className="mb-2">We may use the information we collect for various purposes, including to:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Provide, operate, and maintain our services</li>
                <li>Process your transactions and send related information</li>
                <li>Send you technical notices and support messages</li>
                <li>Respond to your comments, questions, and requests</li>
                <li>Improve our services and develop new features</li>
              </ul>
            </div>

            <div className="border-b border-dark-surface-200/10 pb-6">
              <h2 className="text-xl font-semibold text-sapphire-300 mb-3">4. Information Sharing and Disclosure</h2>
              <p className="mb-4">
                We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties 
                except as described in this Privacy Policy. We may share your information with trusted third parties who 
                assist us in operating our website, conducting our business, or serving our users, so long as those 
                parties agree to keep this information confidential.
              </p>
            </div>

            <div className="border-b border-dark-surface-200/10 pb-6">
              <h2 className="text-xl font-semibold text-sapphire-300 mb-3">5. Data Security</h2>
              <p className="mb-4">
                We implement appropriate technical and organizational measures to protect the security of your personal 
                information. However, please note that no method of transmission over the Internet or method of electronic 
                storage is 100% secure.
              </p>
            </div>

            <div className="border-b border-dark-surface-200/10 pb-6">
              <h2 className="text-xl font-semibold text-sapphire-300 mb-3">6. Your Privacy Rights</h2>
              <p className="mb-2">Depending on your location, you may have certain rights regarding your personal information, including:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>The right to access, update, or delete your information</li>
                <li>The right to object to or restrict certain processing</li>
                <li>The right to data portability</li>
                <li>The right to withdraw consent</li>
              </ul>
            </div>

            <div className="border-b border-dark-surface-200/10 pb-6">
              <h2 className="text-xl font-semibold text-sapphire-300 mb-3">7. Changes to This Privacy Policy</h2>
              <p className="mb-4">
                We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new 
                Privacy Policy on this page and updating the "Last Updated" date at the top of this Privacy Policy.
              </p>
            </div>

            <div className="pt-4">
              <h2 className="text-xl font-semibold text-sapphire-300 mb-3">8. Contact Us</h2>
              <p>
                If you have any questions about this Privacy Policy, please contact us at:
                <br />
                <a href="mailto:privacy@borangi.co.ke" className="text-gold-400 hover:underline">privacy@borangi.co.ke</a>
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <button
              onClick={handleBackToHome}
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-sapphire-500 to-emerald-500 text-white font-medium rounded-full hover:opacity-90 transition-opacity"
            >
              Back to Home
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
