import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import SideTracker from './components/SideTracker';
import MobileDock from './components/MobileDock';
import Footer from './components/Footer';
import Home from './pages/Home';
import Work from './pages/Work';
import ServicesPage from './pages/ServicesPage';
import ProcessPage from './pages/ProcessPage';
import TestimonialsPage from './pages/TestimonialsPage';
import AboutPage from './pages/AboutPage';
import Careers from './pages/Careers';
import ScrollToTop from './components/ScrollToTop';

function AppContent() {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <div className="bg-dark text-white min-h-screen relative font-sans selection:bg-white selection:text-black">
      {/* Global background radial lighting flare */}
      <div className="absolute top-0 left-0 w-full h-[1000px] bg-radial-glow pointer-events-none z-0" />
      
      {/* Navbar navigation panel */}
      <Navbar />

      {/* Dynamic left side section progress tracker (only on Home page) */}
      {isHomePage && <SideTracker />}

      {/* Apple-style floating glassmorphic mobile bottom navigation bar */}
      <MobileDock />

      {/* Core Page Content */}
      <main className="relative z-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/process" element={<ProcessPage />} />
          {/* <Route path="/testimonials" element={<TestimonialsPage />} /> */}
          <Route path="/about" element={<AboutPage />} />
          <Route path="/careers" element={<Careers />} />
        </Routes>
      </main>

      {/* Footer contacts, socials, newsletter */}
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <AppContent />
    </Router>
  );
}

export default App;

