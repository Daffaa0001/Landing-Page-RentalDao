import React from 'react';
import { Phone, MapPin, Mail, MessageCircle, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <div className="pt-32 pb-20 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        
        {/* --- 1. HEADER --- */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Hubungi <span className="text-[#0d6efd]">Kami</span></h2>
          <p className="text-slate-400">Kami siap membantu kebutuhan perjalanan Anda 24/7.</p>
        </div>

        {/* --- 2. INFO GRID (Data Asli) --- */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          <ContactCard icon={<MapPin />} title="Lokasi Kantor" info="Jl. Ketintang, Surabaya" sub="Kec. Gayungan, Jawa Timur 60231" />
          <ContactCard icon={<Phone />} title="Telepon & WhatsApp" info="0818-1818-181" sub="Respon Cepat" />
          <ContactCard icon={<Mail />} title="Email Resmi" info="fasttrack@gmail.com" sub="Pertanyaan Umum" />
          <ContactCard icon={<Clock />} title="Jam Operasional" info="09:00 - 17:00 WIB" sub="Senin - Minggu" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* --- 3. FORMULIR --- */}
          <div className="bg-[#1e293b] p-8 md:p-10 rounded-3xl border border-white/10">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <MessageCircle className="text-[#0d6efd]" /> Kirim Pesan Cepat
            </h3>
            <form className="space-y-4">
              <div>
                <label className="block text-slate-400 text-sm mb-2">Pesan Anda</label>
                <textarea rows="6" className="w-full bg-[#0c1844] border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#0d6efd] outline-none transition-colors" placeholder="Halo FastTrack, saya ingin bertanya tentang..." required></textarea>
              </div>
              <button className="w-full bg-[#0d6efd] text-white py-4 rounded-xl font-bold hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/30 flex justify-center items-center gap-2">
                <Phone size={18} /> Kirim via WhatsApp
              </button>
            </form>
          </div>

          {/* --- 4. MAPS --- */}
          <div className="bg-white/5 rounded-3xl overflow-hidden border border-white/10 h-full min-h-[400px] relative group">
             {/* Menggunakan iframe Google Maps untuk lokasi Surabaya */}
             <iframe 
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.381483863776!2d112.7266!3d-7.3110!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7fbd09351025d%3A0x608e6f10363290!2sKetintang%2C%20Surabaya!5e0!3m2!1sen!2sid!4v1646123456789!5m2!1sen!2sid" 
               width="100%" 
               height="100%" 
               style={{border:0}} 
               allowFullScreen="" 
               loading="lazy" 
               className="grayscale hover:grayscale-0 transition-all duration-500 opacity-70 hover:opacity-100"
             ></iframe>
          </div>
        </div>

      </div>
    </div>
  );
};

const ContactCard = ({ icon, title, info, sub }) => (
  <div className="bg-white/5 p-6 rounded-2xl text-center border border-white/5 hover:border-[#0d6efd]/50 transition-colors hover:-translate-y-1">
    <div className="w-12 h-12 bg-[#0d6efd]/10 text-[#0d6efd] rounded-full flex items-center justify-center mx-auto mb-4">{icon}</div>
    <h4 className="text-white font-bold mb-1">{title}</h4>
    <p className="text-[#0d6efd] font-bold text-lg">{info}</p>
    <p className="text-slate-500 text-xs mt-1">{sub}</p>
  </div>
);

export default Contact;