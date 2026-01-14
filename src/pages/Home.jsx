import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, CheckCircle, ShieldCheck, Clock, Wallet, Star, MapPin } from 'lucide-react';

const Home = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="overflow-hidden bg-[#0c1844] font-sans text-slate-100">
      
      {/* --- 1. HERO SECTION --- */}
      <section className="relative min-h-screen flex items-center pt-20 px-6">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1920" alt="Background" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c1844] via-[#0c1844]/80 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-900/30 text-blue-400 text-xs font-bold uppercase tracking-wider mb-6">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
              FastTrack Rental 2026
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
              Solusi Perjalanan <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Terbaik Anda.</span>
            </h1>
            <p className="text-lg text-slate-300 mb-8 max-w-lg leading-relaxed">
              Kami menyediakan transportasi andal, nyaman, dan terjangkau untuk kebutuhan bisnis maupun liburan. Armada terawat, harga transparan.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/armada" className="px-8 py-4 rounded-xl font-bold text-white shadow-lg bg-[#0d6efd] hover:bg-blue-600 transition-all hover:-translate-y-1 flex items-center gap-2">
                Lihat Mobil <ChevronRight size={20}/>
              </Link>
              <Link to="/contact" className="px-8 py-4 rounded-xl font-bold text-slate-300 border border-slate-600 hover:bg-white/5 transition-all">
                Hubungi Kami
              </Link>
            </div>
          </motion.div>

          {/* Floating Card Animation */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }} 
            animate={{ opacity: 1, x: 0 }} 
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            <div className="relative rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-white/5 backdrop-blur-sm p-2 group">
               <img src="https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=800" alt="Luxury Car" className="rounded-[1.8rem] w-full transform group-hover:scale-105 transition-transform duration-700" />
               <div className="absolute bottom-6 left-6 right-6 bg-[#0f172a]/90 backdrop-blur p-4 rounded-xl border border-white/10 flex justify-between items-center">
                 <div>
                   <p className="text-slate-400 text-xs uppercase font-bold">Best Seller</p>
                   <p className="text-white font-bold text-lg">BMW 320i Sport</p>
                 </div>
                 <div className="text-right">
                   <p className="text-[#0d6efd] font-bold text-lg">Rp 1 Jt</p>
                   <p className="text-slate-500 text-xs">/hari</p>
                 </div>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- 2. STATISTIK --- */}
      <section className="py-10 border-y border-white/5 bg-[#0a1235]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          <StatItem num="500+" label="Unit Kendaraan" />
          <StatItem num="15k+" label="Pelanggan Puas" />
          <StatItem num="24/7" label="Layanan Admin" />
          <StatItem num="5.0" label="Rating Google" />
        </div>
      </section>

      {/* --- 3. KEUNGGULAN (Sesuai index.php) --- */}
      <section className="py-24 px-6 bg-[#0c1844]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Kenapa Memilih <span className="text-[#0d6efd]">FastTrack?</span></h2>
            <p className="text-slate-400">Keunggulan layanan kami untuk kenyamanan Anda.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard icon={<Wallet />} title="Harga Terbaik" desc="Harga kompetitif dan transparan tanpa biaya tersembunyi. Hemat budget, tetap mewah." />
            <FeatureCard icon={<ShieldCheck />} title="Armada Terawat" desc="Kendaraan rutin diservis demi keselamatan & kenyamanan perjalanan Anda." />
            <FeatureCard icon={<Clock />} title="Layanan 24 Jam" desc="Tim support siap membantu kebutuhan mendadak Anda kapan saja dan di mana saja." />
          </div>
        </div>
      </section>

      {/* --- 4. BEST SELLER (Sesuai index.php) --- */}
      <section className="py-24 px-6 bg-[#0f1d4d]/30 relative">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5"></div>
        <div className="max-w-7xl mx-auto relative z-10">
           <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">Armada Favorit</h2>
                <p className="text-slate-400">Unit paling sering disewa oleh pelanggan kami.</p>
              </div>
              <Link to="/armada" className="hidden md:flex text-[#0d6efd] font-bold items-center gap-2 hover:gap-3 transition-all">Lihat Semua <ChevronRight size={20}/></Link>
           </div>

           <div className="grid md:grid-cols-3 gap-8">
              <CarCard 
                name="Toyota Avanza" price="350.000" type="Manual" seat="7 Seat" badge="Top Unit" 
                img="https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&q=80&w=800" 
              />
              <CarCard 
                name="Honda Brio" price="200.000" type="Matic" seat="5 Seat" badge="Hemat" 
                img="https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800" 
              />
              <CarCard 
                name="BMW 320i" price="1.000.000" type="Matic" seat="4 Seat" badge="Premium" 
                img="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800" 
              />
           </div>
        </div>
      </section>

      {/* --- 5. CARA PEMESANAN (7 Langkah index.php) --- */}
      <section className="py-24 px-6 bg-[#0a1435]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
             <h2 className="text-3xl font-bold text-white mb-4">Cara <span className="text-[#0d6efd]">Pemesanan</span></h2>
             <p className="text-slate-400">Ikuti panduan mudah ini untuk mulai menyewa.</p>
          </div>
          
          <div className="space-y-4">
            {[
              "Pastikan Anda sudah Login ke akun Anda.",
              "Buka halaman Rental melalui menu navigasi.",
              "Pilih mobil atau motor yang Anda inginkan.",
              "Klik tombol Sewa Sekarang pada kendaraan pilihan.",
              "Isi formulir pemesanan (Tanggal Mulai & Selesai).",
              "Konfirmasi pesanan dan lakukan pembayaran.",
              "Tunggu konfirmasi admin di menu Pesanan Saya."
            ].map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-6 bg-white/5 p-4 rounded-2xl border border-white/5 hover:border-[#0d6efd]/30 transition-colors cursor-default"
              >
                <div className="w-10 h-10 rounded-full bg-[#0d6efd] flex items-center justify-center text-white font-bold flex-shrink-0 shadow-lg shadow-blue-500/20">
                  {idx + 1}
                </div>
                <p className="text-slate-200 font-medium">{step}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 6. CTA PROMO --- */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto bg-gradient-to-r from-[#0d6efd] to-blue-800 rounded-[3rem] p-12 text-center relative overflow-hidden shadow-2xl">
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Siap Memulai Petualangan?</h2>
            <p className="text-blue-100 mb-8 text-lg">Jangan ragu, hubungi kami sekarang untuk ketersediaan unit terbaik hari ini.</p>
            <Link to="/contact" className="inline-block bg-white text-[#0d6efd] px-10 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors shadow-xl hover:scale-105 transform">
              Hubungi WhatsApp Admin
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

// --- SUB KOMPONEN ---
const StatItem = ({ num, label }) => (
  <div className="text-center group">
    <h3 className="text-3xl font-black text-white mb-1 group-hover:text-[#0d6efd] transition-colors">{num}</h3>
    <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">{label}</p>
  </div>
);

const FeatureCard = ({ icon, title, desc }) => (
  <div className="bg-white/5 p-8 rounded-3xl border border-white/5 hover:border-[#0d6efd]/50 hover:-translate-y-2 transition-all duration-300">
    <div className="w-14 h-14 bg-[#0d6efd]/20 rounded-2xl flex items-center justify-center text-[#0d6efd] mb-6">{icon}</div>
    <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
    <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
  </div>
);

const CarCard = ({ name, price, type, seat, badge, img }) => (
  <div className="group bg-[#1e293b] rounded-3xl overflow-hidden border border-white/5 hover:border-[#0d6efd] transition-all hover:shadow-2xl flex flex-col">
    <div className="h-52 overflow-hidden relative">
      <div className="absolute top-4 left-4 bg-[#0d6efd] text-white text-xs font-bold px-3 py-1 rounded-full z-10 shadow-lg">{badge}</div>
      <img src={img} alt={name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
    </div>
    <div className="p-6 flex-1 flex flex-col">
      <h3 className="text-xl font-bold text-white mb-2">{name}</h3>
      <div className="flex gap-4 text-slate-400 text-xs mb-4">
        <span className="flex items-center gap-1"><CheckCircle size={14} className="text-[#0d6efd]"/> {seat}</span>
        <span className="flex items-center gap-1"><CheckCircle size={14} className="text-[#0d6efd]"/> {type}</span>
      </div>
      <div className="mt-auto flex justify-between items-center border-t border-white/10 pt-4">
        <div>
           <p className="text-slate-400 text-xs">Mulai dari</p>
           <p className="text-[#0d6efd] font-bold text-lg">Rp {price}</p>
        </div>
        <Link to="/armada" className="bg-white/10 hover:bg-[#0d6efd] text-white w-10 h-10 rounded-full flex items-center justify-center transition-colors">
          <ChevronRight size={18}/>
        </Link>
      </div>
    </div>
  </div>
);

export default Home;