import { useState, useEffect } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import HomePage from './Pages/HomePage';
import Services from './Pages/Services';
import ServiceBookingPage from './Pages/ServiceBookingPage';
import HowItWorksPage from './Pages/HowItWorksPage';
import NetworkPage from './Pages/NetworkPage';
import TestimonialsPage from './Pages/TestimonialsPage';
import About from './Pages/About';
import Support from './Pages/Support';
import Login from './Pages/Login';
import Register from './Pages/Register';
import Terms from './Pages/Terms';

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
};

const App = () => {
  const [lang, setLang] = useState('en');
  const [selectedService, setSelectedService] = useState('goods');

  return (
    <div className="min-h-screen flex flex-col bg-[#f2f5ee]">
      <ScrollToTop />
      <Navbar
        lang={lang}
        setLang={setLang}
        setSelectedService={setSelectedService}
      />
      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <HomePage
                  lang={lang}
                  selectedService={selectedService}
                  setSelectedService={setSelectedService}
                />
                <About lang={lang} />
                <Support lang={lang} />
              </>
            }
          />
          <Route path="/services" element={<Services lang={lang} />} />
          <Route
            path="/services/goods-transport"
            element={<ServiceBookingPage key="goods" serviceKey="goods" lang={lang} />}
          />
          <Route
            path="/services/local-professionals"
            element={
              <ServiceBookingPage key="professional" serviceKey="professional" lang={lang} />
            }
          />
          <Route
            path="/services/passenger-rides"
            element={<ServiceBookingPage key="passenger" serviceKey="passenger" lang={lang} />}
          />
          <Route
            path="/how-it-works"
            element={<HowItWorksPage lang={lang} />}
          />
          <Route path="/network" element={<NetworkPage lang={lang} />} />
          <Route
            path="/testimonials"
            element={<TestimonialsPage lang={lang} />}
          />
          <Route path="/about" element={<About lang={lang} standalone />} />
          <Route path="/support" element={<Support lang={lang} standalone />} />
          <Route
            path="/contact"
            element={<Support lang={lang} standalone focusContact />}
          />
          <Route path="/terms" element={<Terms lang={lang} />} />
          <Route path="/login" element={<Login lang={lang} />} />
          <Route path="/register" element={<Register lang={lang} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer lang={lang} />
    </div>
  );
};

export default App;
