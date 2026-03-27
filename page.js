"use client";

import React, { useState, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Calendar, Clock, MapPin, Music, Pause, Play, 
  Send, Copy, Share2, Heart, Baby, BookOpen 
} from "lucide-react";

// --- Komponen Pendukung ---

const CountdownItem = ({ value, label }) => (
  <div className="flex flex-col items-center bg-white/80 backdrop-blur-sm p-3 rounded-xl shadow-sm border border-sage-200 min-w-[70px]">
    <span className="text-2xl font-bold text-sage-800">{value}</span>
    <span className="text-xs uppercase tracking-widest text-sage-600">{label}</span>
  </div>
);

export default function AqiqahPage() {
  const searchParams = useSearchParams();
  const guestName = searchParams.get("to") || "Bapak/Ibu/Saudara/i";
  
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  
  const [timeLeft, setTimeLeft] = useState({ hari: 0, jam: 0, menit: 0, detik: 0 });

  // Countdown Logic
  useEffect(() => {
    const targetDate = new Date("2026-04-02T13:00:00").getTime();
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;
      setTimeLeft({
        hari: Math.floor(distance / (1000 * 60 * 60 * 24)),
        jam: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        menit: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        detik: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleOpenInvitation = () => {
    setIsOpen(true);
    setIsPlaying(true);
    if (audioRef.current) audioRef.current.play();
  };

  const toggleMusic = () => {
    if (isPlaying) audioRef.current.pause();
    else audioRef.current.play();
    setIsPlaying(!isPlaying);
  };

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    alert("Link undangan berhasil disalin!");
  };

  return (
    <main className="relative overflow-hidden">
      {/* Background Music (Dummy Link - Ganti dengan file mp3 islami lembut) */}
      <audio ref={audioRef} loop src="https://www.bensound.com/track18-nature-ambient.mp3" />

      {/* --- LOADER / COVER --- */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div 
            exit={{ translateY: "-100%" }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] bg-[#f4f7f4] flex flex-col items-center justify-center p-6 text-center"
          >
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
              <div className="w-24 h-24 mb-6 mx-auto bg-sage-100 rounded-full flex items-center justify-center border-2 border-sage-200">
                <Baby size={40} className="text-sage-600" />
              </div>
              <p className="font-inter text-sage-600 tracking-widest mb-2 uppercase text-sm">Tasyakuran Aqiqah</p>
              <h1 className="font-playfair text-4xl font-bold text-sage-900 mb-8">Nuha Boa Badiya</h1>
              <div className="mb-8">
                <p className="text-sm text-slate-500 mb-2">Kepada Yth:</p>
                <h3 className="text-xl font-semibold text-sage-800 uppercase tracking-wide">{guestName}</h3>
              </div>
              <button 
                onClick={handleOpenInvitation}
                className="bg-sage-700 text-white px-8 py-3 rounded-full flex items-center gap-2 hover:bg-sage-800 transition-all shadow-lg shadow-sage-200"
              >
                <BookOpen size={18} /> Buka Undangan
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- FLOATING MUSIC CONTROL --- */}
      {isOpen && (
        <button 
          onClick={toggleMusic}
          className="fixed bottom-6 right-6 z-50 p-3 bg-white/70 backdrop-blur-md border border-sage-200 rounded-full shadow-lg text-sage-700"
        >
          {isPlaying ? <Pause size={20} /> : <Play size={20} />}
        </button>
      )}

      {/* --- HERO SECTION --- */}
      <section className="min-h-screen flex flex-col items-center justify-center p-6 bg-[url('https://www.transparenttextures.com/patterns/clean-gray-paper.png')] bg-repeat">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="max-w-2xl text-center"
        >
          <p className="font-inter text-sage-600 tracking-widest mb-4 uppercase">Walimatul Aqiqah</p>
          <h1 className="font-playfair text-5xl md:text-7xl font-bold text-sage-900 mb-6 tracking-tight">
            Nuha Boa Badiya
          </h1>
          <p className="text-slate-600 leading-relaxed max-w-lg mx-auto italic mb-8">
            “Dengan memohon rahmat dan ridha Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk hadir pada acara tasyakuran aqiqah putri kami.”
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#lokasi" className="px-6 py-2 border-2 border-sage-600 text-sage-700 rounded-full font-medium hover:bg-sage-50 transition">Lihat Lokasi</a>
          </div>
        </motion.div>
      </section>

      {/* --- DATA ANAK --- */}
      <section className="py-20 px-6 bg-white relative">
        <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-[#F8F9F5] to-white"></div>
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="max-w-md mx-auto bg-sage-50 rounded-3xl p-8 text-center border border-sage-100 shadow-xl shadow-sage-100/50"
        >
          <div className="mb-6 flex justify-center text-sage-400"><Heart fill="currentColor" size={32} /></div>
          <h2 className="font-playfair text-3xl font-bold text-sage-900 mb-2">Nuha Boa Badiya</h2>
          <p className="text-sage-600 mb-6 tracking-wider">Lahir pada 07 Februari 2026</p>
          <hr className="border-sage-200 my-6 mx-auto w-1/2" />
          <p className="text-sm text-slate-500 italic leading-relaxed">
            "Ya Allah, jadikanlah ia anak yang shalihah, berbakti kepada orang tua, cerdas, dan bermanfaat bagi sesama."
          </p>
        </motion.div>
      </section>

      {/* --- DETAIL ACARA --- */}
      <section id="acara" className="py-20 px-6 bg-[#f4f7f4]">
        <h2 className="text-center font-playfair text-4xl font-bold text-sage-900 mb-12">Waktu & Tempat</h2>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          
          {/* Card 1: Syukuran */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white p-8 rounded-2xl shadow-sm border-t-4 border-sage-600"
          >
            <div className="w-12 h-12 bg-sage-100 rounded-full flex items-center justify-center mb-6 text-sage-700">
              <Calendar size={24} />
            </div>
            <h3 className="text-2xl font-bold text-sage-900 mb-4 font-playfair">Acara Syukuran</h3>
            <div className="space-y-3 text-slate-600">
              <div className="flex items-center gap-3">
                <Calendar size={18} className="text-sage-500" />
                <p>Kamis, 02 April 2026</p>
              </div>
              <div className="flex items-center gap-3">
                <Clock size={18} className="text-sage-500" />
                <p>13.00 WIB – Selesai</p>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Dzikir */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white p-8 rounded-2xl shadow-sm border-t-4 border-sage-300"
          >
            <div className="w-12 h-12 bg-sage-50 rounded-full flex items-center justify-center mb-6 text-sage-600">
              <Clock size={24} />
            </div>
            <h3 className="text-2xl font-bold text-sage-900 mb-4 font-playfair">Dzikir dan Doa</h3>
            <div className="space-y-3 text-slate-600">
              <div className="flex items-center gap-3">
                <Calendar size={18} className="text-sage-500" />
                <p>Kamis, 02 April 2026</p>
              </div>
              <div className="flex items-center gap-3">
                <Clock size={18} className="text-sage-500" />
                <p>20.00 WIB - Selesai</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* --- COUNTDOWN --- */}
        <div className="mt-16 flex flex-wrap justify-center gap-4">
          <CountdownItem value={timeLeft.hari} label="Hari" />
          <CountdownItem value={timeLeft.jam} label="Jam" />
          <CountdownItem value={timeLeft.menit} label="Menit" />
          <CountdownItem value={timeLeft.detik} label="Detik" />
        </div>
      </section>

      {/* --- LOKASI --- */}
      <section id="lokasi" className="py-20 px-6 bg-white">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-block p-4 bg-sage-50 rounded-full mb-6">
            <MapPin size={32} className="text-sage-700" />
          </div>
          <h2 className="font-playfair text-4xl font-bold text-sage-900 mb-4">Lokasi Acara</h2>
          <p className="text-xl text-sage-800 font-semibold mb-2 italic">GRIYA AISYAH BLOK H-5</p>
          <p className="text-slate-500 mb-8">Silahkan tekan tombol di bawah ini untuk melihat navigasi Google Maps.</p>
          
          <a 
            href="https://maps.google.com/?q=GRIYA+AISYAH+BLOK+H-5" // GANTI DENGAN LINK MAPS ASLI
            target="_blank"
            className="inline-flex items-center gap-2 bg-sage-700 text-white px-8 py-4 rounded-full shadow-lg hover:bg-sage-800 transition transform active:scale-95"
          >
            Buka di Google Maps
          </a>
        </div>
      </section>

      {/* --- WHATSAPP & SHARE --- */}
      <section className="py-12 bg-sage-900 text-white text-center">
        <div className="px-6 flex flex-wrap justify-center gap-4">
          <button 
            onClick={() => window.open(`https://wa.me/?text=Assalamu’alaikum, saya ingin mengundang Bapak/Ibu ke acara Aqiqah Nuha Boa Badiya: ${window.location.href}`)}
            className="flex items-center gap-2 px-6 py-2 bg-white/10 border border-white/20 rounded-full hover:bg-white/20 transition"
          >
            <Share2 size={18} /> Share WA
          </button>
          <button 
            onClick={copyLink}
            className="flex items-center gap-2 px-6 py-2 bg-white/10 border border-white/20 rounded-full hover:bg-white/20 transition"
          >
            <Copy size={18} /> Salin Link
          </button>
        </div>
      </section>

      {/* --- CLOSING --- */}
      <section className="py-24 px-6 text-center bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')]">
        <div className="max-w-2xl mx-auto">
          <p className="text-slate-600 mb-8 leading-relaxed">
            “Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.”
          </p>
          <h3 className="font-playfair text-2xl font-bold text-sage-900 mb-4">Wassalamu’alaikum Warahmatullahi Wabarakatuh</h3>
          <p className="font-inter text-sage-600 mt-12 tracking-widest text-sm font-semibold italic">Keluarga Berbahagia,</p>
          <p className="font-playfair text-3xl font-bold mt-2">Bpk. & Ibu [Nama Orang Tua]</p>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-8 bg-sage-50 border-t border-sage-100 text-center text-sm text-sage-600">
        <p>© 2026 Aqiqah Nuha Boa Badiya. Terima kasih atas doa dan kehadirannya.</p>
      </footer>
    </main>
  );
}