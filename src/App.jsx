import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';

// Import Halaman yang sudah dibuat
import Home from './pages/Home';
import Armada from './pages/Armada';
import About from './pages/About';
import Contact from './pages/Contact';

// Komponen agar saat pindah halaman selalu mulai dari atas (Scroll to Top)
const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App = () => {
  return (
    <BrowserRouter>
      {/* Background Utama Navy */}
      <div className="min-h-screen bg-[#0c1844] font-sans text-slate-100 selection:bg-[#0d6efd] selection:text-white">
        <ScrollToTop />
        <Navbar />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/armada" element={<Armada />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

        {/* Footer Sederhana di semua halaman */}
        <footer className="py-8 border-t border-white/10 text-center text-slate-500 text-sm bg-[#020617]">
          <p>&copy; 2026 FastTrack Rental. All Rights Reserved.</p>
        </footer>
      </div>
    </BrowserRouter>
  );
};

export default App;