import { motion } from 'framer-motion';
import aboutImage from '../../assets/who_we_are.jpg';

const About = () => {
  const features = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-sapphire-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: "Lightning Fast",
      description: "Experience blazing fast internet speeds up to 10Gbps for all your needs."
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "99.99% Uptime",
      description: "Industry-leading reliability with our redundant network infrastructure."
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gold-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
      title: "Secure & Private",
      description: "Enterprise-grade security to protect your data and privacy."
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-sapphire-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "No Throttling",
      description: "Truly unlimited data with no speed caps or hidden limits."
    }
  ];

  return (
    <section id="about" className="relative py-24 overflow-hidden bg-gradient-to-b from-dark-primary to-dark-secondary">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-gradient-to-r from-sapphire-500/20 to-transparent rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-gradient-to-l from-gold-500/10 to-transparent rounded-full filter blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20" data-aos="fade-up">
          <span className="inline-flex items-center bg-dark-surface-200/30 backdrop-blur-sm text-sapphire-400 text-sm font-medium px-4 py-2 rounded-full mb-6 border border-sapphire-500/20 shadow-lg">
            <span className="relative flex h-2 w-2 mr-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sapphire-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-sapphire-500"></span>
            </span>
            Our Story
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-dark-text-primary mb-6">
            Who We <span className="text-transparent bg-clip-text bg-gradient-to-r from-sapphire-400 to-emerald-400">Are</span>
          </h2>
          <p className="text-xl text-dark-text-secondary leading-relaxed">
            Borangi is revolutionizing internet access in Kenya with cutting-edge technology and a commitment to bridging the digital divide. We're not just an ISP - we're building the digital infrastructure for Africa's future.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="lg:w-1/2 relative" data-aos="fade-right">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border border-dark-surface-200/20">
              <img
                src={aboutImage}
                alt="Borangi ISP Team"
                className="w-full h-auto transform transition-all duration-700 hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                <div className="text-white">
                  <h3 className="text-2xl md:text-3xl font-bold mb-4 text-white">Our Mission</h3>
                  <p className="text-gray-200 text-base md:text-lg leading-relaxed">To empower businesses and communities through accessible, high-quality digital infrastructure and innovative technology solutions that drive sustainable growth and transformation.</p>
                </div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -z-10 -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-sapphire-500/10 to-transparent rounded-full filter blur-xl"></div>
            <div className="absolute -z-10 -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-gold-500/10 to-transparent rounded-full filter blur-xl"></div>
          </div>

          <div className="lg:w-1/2" data-aos="fade-left">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div 
                  key={index}
                  className="card group"
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-dark-surface-200 to-dark-surface-300 rounded-xl flex items-center justify-center mb-4 shadow-inner group-hover:shadow-sapphire-500/20 transition-shadow duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-dark-text-primary mb-2">{feature.title}</h3>
                  <p className="text-dark-text-muted">{feature.description}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-12 bg-gradient-to-r from-dark-surface-200/50 to-dark-surface-300/50 backdrop-blur-sm p-6 rounded-2xl border border-dark-surface-200/20" data-aos="fade-up" data-aos-delay="200">
              <h3 className="text-xl font-semibold text-dark-text-primary mb-4">Our Commitment</h3>
              <p className="text-dark-text-secondary">
                We're committed to providing exceptional service, transparent pricing, and community-focused solutions that drive digital transformation across Kenya.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
