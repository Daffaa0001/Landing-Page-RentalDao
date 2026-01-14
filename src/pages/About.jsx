import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Target, Heart, Calendar, Users, Briefcase, Map, Star, Award, Building2, MapPin } from 'lucide-react';

const About = () => {
  return (
    <div className="pt-32 pb-20 px-6 min-h-screen bg-[#0c1844]">
      <div className="max-w-7xl mx-auto">
        
        {/* --- 1. LATAR BELAKANG --- */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div initial={{x:-50, opacity:0}} whileInView={{x:0, opacity:1}} transition={{duration:0.8}} viewport={{once:true}}>
            <div className="flex items-center gap-2 text-[#0d6efd] mb-4">
              <Calendar size={20} />
              <span className="font-bold text-sm tracking-wider uppercase">Sejak 2020</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">Mengenal Lebih Dekat <span className="text-[#0d6efd]">FastTrack</span></h2>
            <p className="text-slate-300 mb-6 leading-relaxed text-lg">
              FastTrack Rental Mobil lahir dari sebuah ide sederhana di Surabaya pada <strong className="text-white">2 Februari 2020</strong>: Memberikan kebebasan berkendara tanpa ribet.
            </p>
            <p className="text-slate-400 leading-relaxed mb-6">
              Kami memulai perjalanan ini dari garasi kecil dengan 3 unit mobil. Kini, berkat kepercayaan Anda, kami telah tumbuh menjadi salah satu penyedia layanan transportasi digital terpercaya di Jawa Timur. Fokus kami adalah transparansi, keamanan unit, dan kemudahan akses teknologi.
            </p>
            
            <div className="flex flex-wrap gap-8 border-t border-white/10 pt-8 mt-8">
               <div>
                 <h4 className="text-3xl font-bold text-white">500+</h4>
                 <p className="text-slate-500 text-sm">Unit Tersewa</p>
               </div>
               <div>
                 <h4 className="text-3xl font-bold text-white">4.9</h4>
                 <p className="text-slate-500 text-sm">Rating User</p>
               </div>
               <div>
                 <h4 className="text-3xl font-bold text-white">24/7</h4>
                 <p className="text-slate-500 text-sm">Layanan Support</p>
               </div>
            </div>
          </motion.div>
          
          <motion.div initial={{scale:0.9, opacity:0}} whileInView={{scale:1, opacity:1}} transition={{duration:0.8}} className="relative group">
             <div className="absolute -inset-4 bg-[#0d6efd]/20 blur-3xl rounded-full -z-10 group-hover:bg-[#0d6efd]/30 transition-all duration-500"></div>
             {/* Gambar Ilustrasi Team/Kantor */}
             <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800" alt="Office Discussion" className="rounded-3xl border border-white/10 shadow-2xl w-full hover:scale-[1.02] transition-transform duration-700" />
          </motion.div>
        </div>

        {/* --- 2. NILAI PERUSAHAAN (Cards with Hover) --- */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-white mb-4">Filosofi Kami</h3>
            <p className="text-slate-400">Apa yang membuat kami berbeda dari rental konvensional?</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <ValueCard icon={<Trophy />} title="Kualitas Unit" desc="Standar perawatan tinggi. Mobil selalu dicek mesin, kebersihan, dan kelengkapannya sebelum diserahkan." />
            <ValueCard icon={<Target />} title="Kemudahan Akses" desc="Booking via website semudah belanja online. Upload dokumen, bayar, dan mobil siap diambil." />
            <ValueCard icon={<Heart />} title="Pelayanan Tulus" desc="Kami melayani dengan hati. Supir ramah, admin responsif, dan bantuan darurat di jalan." />
          </div>
        </div>

        {/* --- 3. TIM KAMI (Cards with Hover) --- */}
        <div className="mb-24">
          <div className="text-center mb-16">
             <h3 className="text-3xl font-bold text-white mb-4">Tim Hebat Kami</h3>
             <p className="text-slate-400">Para profesional muda yang bekerja keras di balik layar.</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6">
            <TeamCard name="M. Ridho Dwi P" role="Founder" job="Project Manager" />
            <TeamCard name="M. Akbar Maulana" role="Co-Founder" job="Backend Developer" />
            <TeamCard name="M. Daffa Adnaputra" role="Lead Developer" job="Frontend Developer" />
            <TeamCard name="Widyan Hamizah" role="Marketing" job="UI/UX Designer" />
          </div>
        </div>

        {/* --- KONTEN BARU 1: PARTNER KAMI (Hover Effect) --- */}
        <div className="bg-[#1e293b] rounded-3xl p-10 mb-24 border border-white/5 text-center hover:border-[#0d6efd]/30 transition-all">
           <p className="text-slate-500 uppercase tracking-widest text-xs font-bold mb-8">Dipercaya Oleh Perusahaan & Partner</p>
           <div className="flex flex-wrap justify-center gap-10 opacity-60 hover:opacity-100 transition-all duration-500 items-center grayscale hover:grayscale-0">
              <div className="flex items-center gap-2 text-white font-bold text-xl hover:text-[#0d6efd] transition-colors cursor-default"><Building2/> TOYOTA ASTRA</div>
              <div className="flex items-center gap-2 text-white font-bold text-xl hover:text-[#0d6efd] transition-colors cursor-default"><Building2/> HONDA PROSPECT</div>
              <div className="flex items-center gap-2 text-white font-bold text-xl hover:text-[#0d6efd] transition-colors cursor-default"><Building2/> BANK BCA</div>
              <div className="flex items-center gap-2 text-white font-bold text-xl hover:text-[#0d6efd] transition-colors cursor-default"><Building2/> MANDIRI</div>
           </div>
        </div>

        {/* --- KONTEN BARU 2: LOKASI & JANGKAUAN (Hover Effect) --- */}
        <div className="grid md:grid-cols-2 gap-12 mb-24 items-center">
           <div>
              <h3 className="text-3xl font-bold text-white mb-6">Jangkauan Layanan</h3>
              <p className="text-slate-400 mb-6">
                Meskipun berbasis di Surabaya, layanan kami mencakup berbagai area di Jawa Timur untuk memastikan mobilitas Anda tidak terbatas.
              </p>
              <ul className="space-y-4">
                <LocationItem name="Surabaya (Pusat)" status="Available 24/7" />
                <LocationItem name="Sidoarjo" status="Available" />
                <LocationItem name="Gresik" status="Available" />
                <LocationItem name="Malang / Batu" status="By Request" />
              </ul>
           </div>
           <div className="bg-white/5 rounded-3xl p-2 border border-white/10 h-80 relative overflow-hidden group hover:border-[#0d6efd]/50 transition-colors">
              {/* Gambar Peta Ilustrasi */}
              <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800" alt="Map" className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 flex items-center justify-center">
                 <button className="bg-white text-[#0c1844] px-6 py-3 rounded-full font-bold shadow-xl flex items-center gap-2 hover:scale-105 transition-transform">
                   <Map size={18} /> Cek Lokasi di Maps
                 </button>
              </div>
           </div>
        </div>

        {/* --- KONTEN BARU 3: CALL TO ACTION --- */}
        <div className="text-center py-10">
           <h3 className="text-2xl font-bold text-white mb-4">Siap untuk Perjalanan Bisnis atau Liburan?</h3>
           <p className="text-slate-400 mb-8">Konsultasikan kebutuhan transportasi Anda dengan tim ahli kami.</p>
           <button className="px-8 py-3 bg-[#0d6efd] text-white rounded-xl font-bold hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/30 hover:scale-105 transform">
             Hubungi Tim Marketing
           </button>
        </div>

      </div>
    </div>
  );
};

// Komponen Sub dengan Hover
const ValueCard = ({ icon, title, desc }) => (
  <div className="bg-[#1e293b] p-8 rounded-3xl border border-white/5 hover:border-[#0d6efd] transition-all duration-300 hover:shadow-xl hover:-translate-y-2 group cursor-default">
    <div className="w-14 h-14 bg-[#0d6efd]/10 text-[#0d6efd] rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#0d6efd] group-hover:text-white transition-colors">{icon}</div>
    <h4 className="text-xl font-bold text-white mb-3">{title}</h4>
    <p className="text-slate-400 text-sm leading-relaxed group-hover:text-slate-300">{desc}</p>
  </div>
);

const TeamCard = ({ name, role, job }) => (
  <div className="text-center group bg-white/5 p-6 rounded-3xl border border-white/5 hover:bg-white/10 transition-all hover:-translate-y-2 hover:border-[#0d6efd]/50">
    <div className="w-24 h-24 mx-auto rounded-full overflow-hidden mb-4 border-2 border-[#0d6efd]/50 group-hover:border-[#0d6efd] transition-colors p-1">
      {/* Menggunakan UI Avatars agar gambar PASTI MUNCUL berdasarkan nama */}
      <img src={`https://ui-avatars.com/api/?name=${name}&background=0d6efd&color=fff&size=150`} alt={name} className="w-full h-full object-cover rounded-full" />
    </div>
    <h4 className="text-white font-bold text-sm mb-1 group-hover:text-[#0d6efd] transition-colors">{name}</h4>
    <p className="text-[#0d6efd] text-xs font-bold uppercase tracking-wide mb-1">{role}</p>
    <p className="text-slate-500 text-xs">{job}</p>
  </div>
);

const LocationItem = ({ name, status }) => (
  <div className="flex items-center justify-between p-4 bg-[#1e293b] rounded-xl border border-white/5 hover:border-[#0d6efd] hover:bg-white/5 transition-all cursor-default">
    <div className="flex items-center gap-3">
      <MapPin size={18} className="text-[#0d6efd]" />
      <span className="text-white font-medium">{name}</span>
    </div>
    <span className="text-xs bg-[#0d6efd]/10 text-[#0d6efd] px-3 py-1 rounded-full font-bold">{status}</span>
  </div>
);

export default About;