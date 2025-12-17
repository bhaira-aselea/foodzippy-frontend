import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import RestaurantsSection from './components/RestaurantsSection';
import StatsSection from './components/StatsSection';
import TestimonialsSection from './components/TestimonialsSection';
import PartnershipSection from './components/PartnershipSection';
import Footer from './components/Footer';
import OurStoryPanel from './components/OurStoryPanel';
import WhatWeOffer from './components/WhatWeOffer';
import HowItWorks from './components/HowItWorks';
import FranchiseFormModal from './components/FranchiseFormModal';
import FranchiseRegistration from './pages/FranchiseRegistration';

function HomePage() {
  const [isStoryPanelOpen, setIsStoryPanelOpen] = useState(false);
  const [isFranchiseFormOpen, setIsFranchiseFormOpen] = useState(false);

  useEffect(() => {
    if (isStoryPanelOpen || isFranchiseFormOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isStoryPanelOpen, isFranchiseFormOpen]);

  return (
    <div className="min-h-screen bg-white">
      <Navbar 
        onOpenStoryPanel={() => setIsStoryPanelOpen(true)} 
        onOpenFranchiseForm={() => setIsFranchiseFormOpen(true)} 
      />
      <Hero />
      <WhatWeOffer />
      <HowItWorks />
      <RestaurantsSection />
      <StatsSection />
      <TestimonialsSection />
      <PartnershipSection />
      <Footer />
      <OurStoryPanel isOpen={isStoryPanelOpen} onClose={() => setIsStoryPanelOpen(false)} />
      <FranchiseFormModal isOpen={isFranchiseFormOpen} onClose={() => setIsFranchiseFormOpen(false)} />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/vendor-registration" element={<FranchiseRegistration />} />
      </Routes>
    </Router>
  );
}

export default App;
