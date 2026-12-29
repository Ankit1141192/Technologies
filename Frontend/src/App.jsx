import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import HomePage from './Pages/HomePage';
import Services from './Pages/Services';
import About from './Pages/About';
import Support from './Pages/Support';
import Login from './Pages/Login';
import Register from './Pages/Register';

const App = () => {
  const [lang, setLang] = useState('en');
  const [selectedService, setSelectedService] = useState('goods');

  return (
    <div className="min-h-screen flex flex-col bg-[#f2f5ee]">
      <Navbar lang={lang} setLang={setLang} />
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
          <Route path="/about" element={<About lang={lang} />} />
          <Route path="/support" element={<Support lang={lang} />} />
          <Route path="/login" element = {<Login/>} />
          <Route path = "/register" element = {<Register/>} />
        </Routes>
      </main>
      <Footer lang={lang} />
    </div>
  );
};

export default App;
