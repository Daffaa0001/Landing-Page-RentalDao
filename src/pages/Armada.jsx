import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Zap, Fuel, Filter, AlertCircle, Check, Star, Shield, Award, Info, ThumbsUp, Wind, Music } from 'lucide-react';

// Data Mobil dengan Gambar Valid & Stabil
const allCars = [
  { id: 1, name: "Toyota Avanza", brand: "Toyota", price: "350.000", image: "https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&q=80&w=800", seat: "7", trans: "Manual", fuel: "Bensin" },
  { id: 2, name: "Honda Brio", brand: "Honda", price: "200.000", image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800", seat: "5", trans: "Matic", fuel: "Bensin" },
  { id: 3, name: "BMW 320i", brand: "BMW", price: "1.000.000", image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800", seat: "4", trans: "Matic", fuel: "Pertamax" },
  { id: 4, name: "Toyota Innova Reborn", brand: "Toyota", price: "550.000", image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=800", seat: "7", trans: "Matic", fuel: "Diesel" },
  { id: 5, name: "Lamborghini Aventador", brand: "Lamborghini", price: "15.000.000", image: "https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&q=80&w=800", seat: "2", trans: "Matic", fuel: "Pertamax Turbo" },
  { id: 6, name: "Suzuki Ertiga", brand: "Suzuki", price: "300.000", image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&q=80&w=800", seat: "7", trans: "Manual", fuel: "Bensin" },
];

const Armada = () => {
  const [filter, setFilter] = useState('Semua');

  const filteredCars = filter === 'Semua' 
    ? allCars 
    : allCars.filter(car => car.brand === filter);

  return (
    <div className="pt-32 pb-20 px-6 min-h-screen bg-[#0c1844]">
      <div className="max-w-7xl mx-auto">
        
        {/* --- HEADER --- */}
        <div className="text-center mb-16">
          <motion.div initial={{opacity:0, y:-20}} animate={{opacity:1, y:0}}>
            <h2 className="text-4xl font-bold text-white mb-4">Daftar <span className="text-[#0d6efd]">Armada</span></h2>
            <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
              Temukan kendaraan yang pas untuk gaya Anda. Dari City Car hemat hingga Supercar mewah untuk momen spesial.
            </p>
          </motion.div>
          
          <div className="flex flex-wrap justify-center gap-3">
            <div className="flex items-center gap-2 text-slate-400 mr-2"><Filter size={16}/> Filter:</div>
            {['Semua', 'Honda', 'BMW', 'Toyota', 'Suzuki', 'Lamborghini'].map((cat, i) => (
              <button 
                key={i} 
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 rounded-full border border-white/10 text-sm font-medium transition-all hover:bg-white/10 hover:border-[#0d6efd] ${filter === cat ? 'bg-[#0d6efd] text-white border-transparent shadow-lg scale-105' : 'text-slate-300'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* --- KATALOG GRID --- */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          <AnimatePresence>
            {filteredCars.map((car) => (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.9 }} 
                animate={{ opacity: 1, scale: 1 }} 
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={car.id} 
                // Hover Effect: Scale Up & Shadow Glow
                className="bg-[#1e293b] border border-white/5 rounded-3xl overflow-hidden hover:border-[#0d6efd] transition-all duration-300 hover:shadow-[0_0_30px_rgba(13,110,253,0.15)] hover:-translate-y-2 group flex flex-col cursor-pointer"
              >
                <div className="h-56 overflow-hidden relative bg-slate-800">
                  <span className="absolute top-4 right-4 bg-black/60 backdrop-blur text-white text-xs font-bold px-3 py-1 rounded-full z-10">{car.brand}</span>
                  <img src={car.image} alt={car.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-white group-hover:text-[#0d6efd] transition-colors">{car.name}</h3>
                    <div className="flex gap-1 text-yellow-400">
                      <Star size={12} fill="currentColor" /> <span className="text-xs text-slate-300">4.9</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-slate-400 text-xs mb-6">
                    <span className="flex items-center justify-center gap-1 bg-white/5 p-2 rounded-lg border border-white/5 group-hover:bg-[#0d6efd]/10 transition-colors"><Users size={14} className="text-[#0d6efd]"/> {car.seat}</span>
                    <span className="flex items-center justify-center gap-1 bg-white/5 p-2 rounded-lg border border-white/5 group-hover:bg-[#0d6efd]/10 transition-colors"><Zap size={14} className="text-[#0d6efd]"/> {car.trans}</span>
                    <span className="flex items-center justify-center gap-1 bg-white/5 p-2 rounded-lg border border-white/5 group-hover:bg-[#0d6efd]/10 transition-colors"><Fuel size={14} className="text-[#0d6efd]"/> {car.fuel}</span>
                  </div>
                  <div className="mt-auto flex justify-between items-center pt-4 border-t border-white/10">
                    <div>
                      <p className="text-slate-400 text-xs">Mulai dari</p>
                      <p className="text-white font-bold text-lg">Rp {car.price}<span className="text-xs font-normal text-slate-500">/hari</span></p>
                    </div>
                    <button className="bg-[#0d6efd] text-white px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20 hover:scale-105 transform">
                      Sewa
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* --- KONTEN BARU 1: PROMO SPESIAL (Hover Effect) --- */}
        <div className="mb-24 hover:scale-[1.01] transition-transform duration-500">
          <div className="bg-gradient-to-r from-[#0d6efd] to-indigo-600 rounded-[2.5rem] p-10 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-10 opacity-10"><Award size={150} color="white" /></div>
            <div className="relative z-10 text-center md:text-left">
              <span className="bg-white/20 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 inline-block">Promo Terbatas</span>
              <h3 className="text-3xl md:text-4xl font-black text-white mb-2">Diskon 20% + Gratis Supir</h3>
              <p className="text-blue-100 max-w-lg">Khusus untuk penyewaan di atas 3 hari. Gunakan kode voucher <strong className="text-white bg-white/20 px-2 rounded">FAST20</strong> saat checkout.</p>
            </div>
            <button className="relative z-10 bg-white text-[#0d6efd] px-8 py-4 rounded-xl font-bold hover:scale-105 transition-transform shadow-lg whitespace-nowrap">
              Ambil Promo
            </button>
          </div>
        </div>

        {/* --- KONTEN BARU 2: FASILITAS UNIT (Hover Effect) --- */}
        <div className="mb-24">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Fasilitas Standar Kami</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <FeatureItem icon={<Wind />} title="AC Dingin" desc="Dijamin sejuk 100%" />
            <FeatureItem icon={<Music />} title="Full Audio" desc="Bluetooth & USB" />
            <FeatureItem icon={<Zap />} title="Charger HP" desc="Tersedia USB Port" />
            <FeatureItem icon={<Check />} title="Unit Wangi" desc="Parfum Premium" />
          </div>
        </div>

        {/* --- KONTEN BARU 3: FAQ ARMADA (Hover Effect) --- */}
        <div className="grid md:grid-cols-2 gap-12 mb-24 items-start">
           <div>
              <h3 className="text-3xl font-bold text-white mb-6">Pertanyaan Populer</h3>
              <p className="text-slate-400 mb-6">Informasi yang sering ditanyakan pelanggan sebelum menyewa mobil di FastTrack.</p>
              <div className="space-y-4">
                <FaqItem q="Apakah harga sudah termasuk BBM?" a="Belum. Harga yang tertera adalah sewa unit saja. BBM dikembalikan ke posisi semula (Bar to Bar)." />
                <FaqItem q="Apa syarat lepas kunci?" a="Wajib memiliki E-KTP asli, SIM A aktif, dan akun media sosial untuk verifikasi data." />
                <FaqItem q="Apakah bisa sewa setengah hari?" a="Minimal durasi sewa adalah 12 jam. Untuk pemakaian di bawah itu tetap dihitung 12 jam." />
              </div>
           </div>
           
           {/* Info Box Syarat (Hover Effect) */}
           <div className="bg-[#1e293b] p-8 rounded-3xl border border-white/5 hover:border-[#0d6efd]/30 transition-all hover:shadow-xl">
              <div className="flex items-center gap-3 mb-6">
                <AlertCircle className="text-[#0d6efd]" size={32} />
                <h4 className="text-xl font-bold text-white">Catatan Penting</h4>
              </div>
              <ul className="space-y-4 text-slate-300 text-sm">
                <li className="flex gap-3"><span className="w-2 h-2 mt-2 rounded-full bg-red-500"></span>Denda keterlambatan Rp 50.000/jam.</li>
                <li className="flex gap-3"><span className="w-2 h-2 mt-2 rounded-full bg-red-500"></span>Dilarang merokok di dalam mobil.</li>
                <li className="flex gap-3"><span className="w-2 h-2 mt-2 rounded-full bg-green-500"></span>Gratis antar jemput dalam jarak 5KM.</li>
                <li className="flex gap-3"><span className="w-2 h-2 mt-2 rounded-full bg-green-500"></span>Asuransi All Risk (Own Risk Rp 300rb).</li>
              </ul>
           </div>
        </div>

      </div>
    </div>
  );
};

// Komponen Sub dengan Hover
const FeatureItem = ({ icon, title, desc }) => (
  <div className="bg-white/5 p-6 rounded-2xl border border-white/5 text-center hover:bg-[#1e293b] hover:border-[#0d6efd] hover:-translate-y-2 transition-all duration-300 cursor-default">
    <div className="w-12 h-12 mx-auto bg-[#0d6efd]/10 text-[#0d6efd] rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">{icon}</div>
    <h4 className="text-white font-bold mb-1">{title}</h4>
    <p className="text-slate-500 text-xs">{desc}</p>
  </div>
);

const FaqItem = ({ q, a }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border border-white/10 rounded-xl bg-[#1e293b]/50 overflow-hidden hover:border-[#0d6efd]/30 transition-colors">
      <button onClick={() => setIsOpen(!isOpen)} className="w-full flex justify-between items-center p-4 text-left text-white font-medium hover:bg-white/5 transition-colors">
        {q}
        <Info size={18} className="text-slate-500" />
      </button>
      {isOpen && <div className="p-4 pt-0 text-slate-400 text-sm border-t border-white/5">{a}</div>}
    </div>
  );
};

export default Armada;