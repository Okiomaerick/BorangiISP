import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const TermsOfService = () => {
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
            Borangi Hotspot – Terms and Conditions
          </h1>
          
          <p className="mb-8 text-gray-300 text-center">
            By connecting to the Borangi Hotspot network, you agree to the following terms and conditions:
          </p>

          <div className="space-y-6 text-gray-200">
            <div className="border-b border-dark-surface-200/10 pb-6">
              <h2 className="text-xl font-semibold text-sapphire-300 mb-3">1. Access & Use</h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>This hotspot service is provided for internet access via prepaid plans only.</li>
                <li>Internet access is available only after a valid purchase has been made through the Borangi platform.</li>
                <li>Unauthorized access or tampering with the system is strictly prohibited.</li>
              </ul>
            </div>

            <div className="border-b border-dark-surface-200/10 pb-6">
              <h2 className="text-xl font-semibold text-sapphire-300 mb-3">2. Fair Use Policy</h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>All users must use the network responsibly and refrain from any activity that may negatively affect other users.</li>
                <li>Bandwidth is shared—activities such as torrenting, illegal streaming, or excessive downloads may result in limited access or disconnection.</li>
              </ul>
            </div>

            <div className="border-b border-dark-surface-200/10 pb-6">
              <h2 className="text-xl font-semibold text-sapphire-300 mb-3">3. Security</h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>Public Wi-Fi poses inherent risks. Users are responsible for securing their devices.</li>
                <li>Borangi will not be liable for data loss, hacking, or privacy breaches that occur over the network.</li>
              </ul>
            </div>

            <div className="border-b border-dark-surface-200/10 pb-6">
              <h2 className="text-xl font-semibold text-sapphire-300 mb-3">4. Payments & Access Duration</h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>Payments are non-refundable once the package is activated.</li>
                <li>Access time begins immediately after purchase and expires as per the plan duration selected.</li>
              </ul>
            </div>

            <div className="border-b border-dark-surface-200/10 pb-6">
              <h2 className="text-xl font-semibold text-sapphire-300 mb-3">5. User Credentials</h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>Each user is issued a unique username and password upon purchase.</li>
                <li>Sharing login credentials is not permitted. Any misuse may lead to suspension of service.</li>
              </ul>
            </div>

            <div className="border-b border-dark-surface-200/10 pb-6">
              <h2 className="text-xl font-semibold text-sapphire-300 mb-3">6. Support & Issues</h2>
              <p className="mb-2">In case of any issues (e.g., non-receipt of login credentials), users are required to contact support via:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Phone: <a href="tel:0769702224" className="text-gold-400 hover:underline">0769 702 224</a></li>
                <li>WhatsApp: <a href="https://wa.me/254769702224" target="_blank" rel="noopener noreferrer" className="text-gold-400 hover:underline">Borangi WhatsApp</a></li>
              </ul>
            </div>

            <div className="border-b border-dark-surface-200/10 pb-6">
              <h2 className="text-xl font-semibold text-sapphire-300 mb-3">7. Service Availability</h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>While we aim for 99% uptime, service may be interrupted for maintenance or due to external network issues.</li>
                <li>Borangi is not liable for service downtimes or data loss during such periods.</li>
              </ul>
            </div>

            <div className="pt-4">
              <h2 className="text-xl font-semibold text-sapphire-300 mb-3">8. Acceptance</h2>
              <p>By connecting to the Borangi Hotspot network—even prior to making a purchase—you agree to comply with these terms.</p>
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

export default TermsOfService;
