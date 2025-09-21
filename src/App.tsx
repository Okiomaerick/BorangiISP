import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import AOS from 'aos';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Packages from './components/Packages/Packages';
import CoverageCheck from './components/CoverageCheck/CoverageCheck';
import Contact from './components/Contact/Contact';
import FAQ from './components/FAQ/FAQ';
import Footer from './components/Footer/Footer';
import TermsOfService from './components/TermsOfService/TermsOfService';
import PrivacyPolicy from './components/PrivacyPolicy/PrivacyPolicy';
import SiteMap from './components/SiteMap/SiteMap';
import SpeedTest from './components/SpeedTest/SpeedTest';
import ScrollToTop from './components/ScrollToTop/ScrollToTop';

function MainContent() {
  const location = useLocation();

  useEffect(() => {
    // Handle scroll to hash if present
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        // Small timeout to ensure the page has rendered
        const timer = setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 50);
        return () => clearTimeout(timer);
      }
    }
  }, [location]);

  return (
    <>
      <Navbar />
      <main>
        <div id="hero"><Hero /></div>
        <div id="coverage"><CoverageCheck /></div>
        <div id="about"><About /></div>
        <div id="packages"><Packages /></div>
        <div id="contact"><Contact /></div>
        <div id="speedtest" className="py-16 bg-dark-secondary">
          <div className="container mx-auto px-4">
            <SpeedTest />
          </div>
        </div>
        <div id="faq"><FAQ /></div>
      </main>
      <Footer />
    </>
  );
}

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-dark-primary text-white">
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<MainContent />} />
          <Route path="/terms" element={<TermsOfService />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/sitemap" element={<SiteMap />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
