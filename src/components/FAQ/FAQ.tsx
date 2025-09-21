import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'What internet speeds can I expect with Borangi ISP?',
      answer: 'Our internet speeds vary by package, ranging from 10Mbps for basic plans up to 50Mbps+ for business plans. Actual speeds may vary based on network conditions and your location.'
    },
    {
      question: 'How do I check if Borangi ISP is available in my area?',
      answer: 'You can check coverage by using our Coverage Map tool above. Simply enter your location details to see if we service your area.'
    },
    {
      question: 'What is the installation process like?',
      answer: 'Our standard installation includes setting up the necessary equipment and ensuring you have a strong, stable connection. A technician will schedule a convenient time for installation after you sign up.'
    },
    {
      question: 'What equipment do I need for Borangi internet?',
      answer: 'We provide all necessary equipment including a modem and router. For optimal performance, we recommend using our provided equipment, but you can use your own compatible router if preferred.'
    },
    {
      question: 'How do I make payments for my Borangi subscription?',
      answer: 'We accept various payment methods including M-Pesa, credit/debit cards, and bank transfers. You can make payments through our customer portal or via our mobile app.'
    },
    {
      question: 'What is your customer support availability?',
      answer: 'Our customer support is available 24/7. You can reach us through phone, email, or live chat on our website for any technical issues or inquiries.'
    },
    {
      question: 'Is there a contract or can I cancel anytime?',
      answer: 'We offer both contract and no-contract options. You can choose the plan that best suits your needs. There are no cancellation fees for our no-contract plans.'
    },
    {
      question: 'How do I reset my router if I\'m having connection issues?',
      answer: 'You can reset your router by pressing and holding the reset button for 10 seconds. This will restore factory settings. For step-by-step guidance, please contact our support team.'
    }
  ];

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 bg-dark-surface/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Frequently Asked Questions
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-sapphire-400 to-emerald-400 mx-auto"></div>
          <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
            Find answers to common questions about our services, plans, and support.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="mb-4 overflow-hidden rounded-lg border border-dark-surface-200/10"
            >
              <button
                className={`w-full px-6 py-4 text-left flex justify-between items-center transition-colors ${
                  activeIndex === index 
                    ? 'bg-gradient-to-r from-sapphire-500/10 to-emerald-500/10 text-white' 
                    : 'bg-dark-surface/50 hover:bg-dark-surface/70 text-gray-200'
                }`}
                onClick={() => toggleAccordion(index)}
              >
                <span className="font-medium text-lg">{faq.question}</span>
                <motion.span
                  animate={{ rotate: activeIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="ml-4 text-sapphire-300"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </motion.span>
              </button>
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 py-4 bg-dark-surface/30 text-gray-300 border-t border-dark-surface-200/10">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
          
          <div className="mt-8 text-center">
            <p className="text-gray-400 mb-4">
              Still have questions? Our team is here to help!
            </p>
            <a 
              href="#contact" 
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-sapphire-500 to-emerald-500 text-white font-medium rounded-full hover:opacity-90 transition-opacity"
            >
              Contact Support
              <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
