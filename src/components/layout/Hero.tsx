import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { motion } from 'motion/react';
import { MapPin, Calendar, Search } from 'lucide-react';

export const Hero = () => {
  const { theme } = useTheme();

  if (theme === 'tropical') {
    return (
      <div className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80"
            alt="Bali Villa"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-[#fbfdf9]" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-handwriting text-5xl md:text-7xl text-white mb-6"
          >
            Selamat Datang di Villa Amarta
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto"
          >
            Nikmati liburan yang tenang dan nyaman di villa eksklusif kami di Ubud, Bali.
          </motion.p>

          {/* Search Bar */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-3 rounded-full shadow-xl flex flex-col md:flex-row items-center gap-2 max-w-2xl mx-auto"
          >
            <div className="flex-1 flex items-center gap-3 px-4 py-2 w-full md:w-auto">
              <Calendar className="text-[var(--color-primary)]" />
              <input type="text" placeholder="Tanggal Check in - Check out" className="w-full outline-none text-gray-700" />
            </div>
            <Button size="lg" className="w-full md:w-auto rounded-full px-8">
              <Search className="w-5 h-5 mr-2" />
              Cek Ketersediaan
            </Button>
          </motion.div>
        </div>
      </div>
    );
  }

  if (theme === 'luxury') {
    return (
      <div className="relative min-h-screen flex items-center justify-center">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80"
            alt="Luxury Villa"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="border border-[var(--color-primary)]/30 p-8 md:p-16 backdrop-blur-sm bg-black/20"
          >
            <h2 className="text-[var(--color-primary)] tracking-[0.3em] uppercase text-sm mb-6">Penginapan Eksklusif</h2>
            <h1 className="font-heading text-4xl md:text-6xl text-white mb-8 leading-tight">
              TINGKATKAN <br />
              <span className="text-[var(--color-primary)] italic">Pengalaman Anda</span>
            </h1>
            <p className="text-gray-300 max-w-xl mx-auto mb-10 font-light">
              Nikmati kemewahan dan privasi tanpa batas di Villa Amarta, destinasi peristirahatan terbaik Anda.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg">Lihat Fasilitas</Button>
              <Button variant="outline" size="lg">Hubungi Kami</Button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  if (theme === 'bento') {
    return (
      <div className="relative pt-32 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-[auto_auto_auto] gap-4 h-auto md:h-[600px]">
          {/* Hero Card */}
          <Card className="md:col-span-2 md:row-span-3 relative overflow-hidden flex flex-col justify-end p-8 text-white">
            <div className="absolute inset-0 z-0">
              <img src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            </div>
            <div className="relative z-10">
              <div className="inline-block px-3 py-1 bg-[var(--color-accent)] text-[#1b3022] text-xs font-bold uppercase tracking-wider rounded-full mb-4">Villa Eksklusif</div>
              <h1 className="font-heading text-4xl md:text-5xl mb-2">Selamat Datang di Villa Amarta</h1>
              <p className="opacity-90 max-w-md">Nikmati liburan yang tenang dan nyaman di villa eksklusif kami di Ubud, Bali.</p>
            </div>
          </Card>
          
          {/* Booking Card */}
          <Card className="md:col-span-2 md:row-span-2 p-8 flex flex-col justify-center">
            <h2 className="font-heading text-2xl mb-4">Cek Ketersediaan</h2>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-[10px] uppercase tracking-wider text-gray-500 mb-1">Tanggal</label>
                <div className="flex items-center gap-2 border border-[#EEE] rounded-[10px] p-3">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <input type="text" placeholder="Check in - Check out" className="w-full outline-none bg-transparent text-sm" />
                </div>
              </div>
            </div>
            <Button className="mt-4 w-full sm:w-auto self-start">Cari Jadwal</Button>
          </Card>

          {/* Price Card */}
          <Card className="md:col-span-1 md:row-span-1 bg-[var(--color-primary)] text-white flex flex-col items-center justify-center p-6 text-center">
             <div className="text-sm opacity-80 mb-1">Mulai dari</div>
             <div className="font-heading text-3xl font-bold mb-1">Rp 2.5 Juta</div>
             <div className="text-sm opacity-80">/ malam</div>
          </Card>

          {/* Map Card */}
          <Card className="md:col-span-1 md:row-span-1 bg-[var(--color-secondary)] flex items-center justify-center p-6 border border-dashed border-[var(--color-primary)]">
            <div className="text-center">
              <div className="text-3xl mb-2">📍</div>
              <div className="text-[10px] font-bold text-[var(--color-primary)] tracking-wider">UBUD, BALI</div>
            </div>
          </Card>

          {/* Review Card */}
          <Card className="md:col-span-4 md:row-span-1 p-6 flex flex-col md:flex-row items-center gap-6 relative overflow-hidden">
            <div className="flex-shrink-0 text-center md:text-left">
              <div className="font-heading text-3xl font-bold text-[var(--color-accent)]">4.92</div>
              <div className="text-xs opacity-80 text-gray-500">128 Ulasan</div>
            </div>
            <div className="hidden md:block w-px h-10 bg-[#EEE]"></div>
            <div className="z-10 text-center md:text-left">
              <p className="italic text-sm text-gray-600 mb-1">"Pengalaman menginap paling damai yang pernah kami rasakan. Pemandangan matahari terbenam dari teras sangat luar biasa."</p>
              <p className="text-xs font-bold">— Budi & Siska, Jakarta</p>
            </div>
            <div className="absolute bottom-0 left-0 w-full h-10 bg-[var(--color-primary)] opacity-5" style={{ maskImage: 'radial-gradient(circle at 50% 100%, transparent 20%, black 21%)', maskSize: '40px 40px', WebkitMaskImage: 'radial-gradient(circle at 50% 100%, transparent 20%, black 21%)', WebkitMaskSize: '40px 40px' }}></div>
          </Card>
        </div>
      </div>
    );
  }

  // Scandi Theme
  return (
    <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-secondary)] text-[var(--color-primary)] text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-[var(--color-primary)]" />
              Villa Modern & Nyaman
            </div>
            <h1 className="font-heading text-5xl lg:text-7xl font-bold text-[var(--color-text)] mb-6 leading-tight">
              Temukan <br />
              ketenangan.
            </h1>
            <p className="text-lg text-[var(--color-text-muted)] mb-8 max-w-lg">
              Retret minimalis yang dirancang untuk membantu Anda beristirahat dari kebisingan dan terhubung kembali dengan alam.
            </p>
            
            <div className="bg-white p-2 rounded-xl shadow-sm border border-gray-100 flex flex-col sm:flex-row gap-2 max-w-md">
              <div className="flex-1 flex items-center gap-3 px-4 py-2">
                <Calendar className="text-gray-400 w-5 h-5" />
                <input type="text" placeholder="Pilih tanggal menginap..." className="w-full outline-none bg-transparent" />
              </div>
              <Button>Cari</Button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative h-[500px] lg:h-[600px] rounded-2xl overflow-hidden"
          >
            <img 
              src="https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&q=80"
              alt="Modern Cabin"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
};
