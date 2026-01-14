import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Fungsi untuk mengecek menu aktif
  const isActive = (path) => location.pathname === path ? "text-[#0d6efd]" : "text-slate-300 hover:text-white";

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#0c1844]/90 backdrop-blur-md border-b border-white/10 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white text-xl bg-[#0d6efd] shadow-lg shadow-blue-900/50">
            F
          </div>
          <span className="text-xl font-bold text-white tracking-tight">FastTrack</span>
        </Link>

        {/* MENU DESKTOP */}
        <div className="hidden md:flex gap-8 items-center font-medium text-sm">
          <Link to="/" className={`${isActive('/')} transition-colors`}>Beranda</Link>
          <Link to="/armada" className={`${isActive('/armada')} transition-colors`}>Daftar Mobil</Link>
          <Link to="/about" className={`${isActive('/about')} transition-colors`}>Tentang Kami</Link>
          <Link to="/contact" className={`${isActive('/contact')} transition-colors`}>Kontak</Link>
        </div>

        {/* TOMBOL LOGIN */}
        <div className="hidden md:block">
           <a href="https://rentyourcar.wasmer.app/" target="_blank" className="bg-[#0d6efd] hover:bg-blue-600 text-white px-6 py-2.5 rounded-full font-bold text-sm transition-all shadow-lg hover:shadow-blue-500/30">
            Login Member
          </a>
        </div>

        {/* TOMBOL MOBILE */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white">
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* MENU MOBILE */}
      {isOpen && (
        <div className="md:hidden bg-[#0c1844] border-t border-white/10 px-6 py-4 flex flex-col gap-4">
          <Link to="/" onClick={() => setIsOpen(false)} className="text-slate-300 hover:text-[#0d6efd]">Beranda</Link>
          <Link to="/armada" onClick={() => setIsOpen(false)} className="text-slate-300 hover:text-[#0d6efd]">Daftar Mobil</Link>
          <Link to="/about" onClick={() => setIsOpen(false)} className="text-slate-300 hover:text-[#0d6efd]">Tentang Kami</Link>
          <Link to="/contact" onClick={() => setIsOpen(false)} className="text-slate-300 hover:text-[#0d6efd]">Kontak</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;