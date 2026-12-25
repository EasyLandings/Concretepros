import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import Reviews from './pages/Reviews';
import LehighValleyServiceAreas from './pages/LehighValleyServiceAreas';
import LvContractors from './pages/Lvcontractors';
import Driveways from './pages/Driveways';
import PatiosWalkways from './pages/PatiosWalkways';
import FoundationsSlabs from './pages/FoundationsSlabs';
import StampedDecorative from './pages/StampedDecorative';
import RetainingWalls from './pages/RetainingWalls';
import ConcreteRepair from './pages/ConcreteRepair';
import ScrollToTop from './components/ScrollToTop';
import NotFound from './pages/NotFound';
import './App.css';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { trackPageView } from './analytics';

function App() {
  const location = useLocation();

  useEffect(() => {
    trackPageView(location.pathname);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.href = 'https://www.lehighvalleyconcretepros.com' + location.pathname;
    }
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) {
      ogUrl.content = 'https://www.lehighvalleyconcretepros.com' + location.pathname;
    }
  }, [location]);
  return (
    <div className="site">
      <ScrollToTop />
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/lehigh-valley-concrete-contractor" element={<LvContractors />} />
          <Route path="/lehigh-valley-service-areas" element={<LehighValleyServiceAreas />} />
          <Route path="/concrete-driveways" element={<Driveways />} />
          <Route path="/concrete-patios-walkways" element={<PatiosWalkways />} />
          <Route path="/concrete-foundations-slabs" element={<FoundationsSlabs />} />
          <Route path="/stamped-decorative-concrete" element={<StampedDecorative />} />
          <Route path="/retaining-walls" element={<RetainingWalls />} />
          <Route path="/concrete-repair-resurfacing" element={<ConcreteRepair />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
