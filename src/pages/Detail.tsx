import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTheme } from '@/context/ThemeContext';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Star, MapPin, Wifi, Coffee, Car, Wind, CheckCircle } from 'lucide-react';

const PACKAGES = {
  '1': {
    title: 'Paket Standar',
    location: 'Seluruh Area Villa',
    price: '2.500.000',
    rating: 4.9,
    reviews: 128,
    description: 'Nikmati seluruh area Villa Amarta dengan privasi penuh. Cocok untuk liburan bersama teman atau keluarga kecil. Dilengkapi dengan fasilitas lengkap untuk kenyamanan Anda.',
    images: [
      'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&q=80'
    ]
  },
  '2': {
    title: 'Paket Honeymoon',
    location: 'Termasuk Sarapan & Dekorasi',
    price: '3.200.000',
    rating: 5.0,
    reviews: 84,
    description: 'Rayakan momen spesial Anda dengan paket Honeymoon kami. Termasuk sarapan mengapung (floating breakfast) di kolam renang pribadi, dekorasi romantis di kamar, dan makan malam romantis.',
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&q=80'
    ]
  },
  '3': {
    title: 'Paket Keluarga',
    location: 'Termasuk Sarapan & Ekstra Bed',
    price: '3.800.000',
    rating: 4.8,
    reviews: 256,
    description: 'Liburan seru bersama seluruh keluarga besar. Paket ini sudah termasuk sarapan untuk 6 orang, tambahan tempat tidur ekstra, dan akses penuh ke semua fasilitas villa.',
    images: [
      'https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&q=80'
    ]
  }
};

export const Detail = () => {
  const { id } = useParams();
  const { theme } = useTheme();

  // Mock data based on ID
  const villa = PACKAGES[id as keyof typeof PACKAGES] || PACKAGES['1'];

  return (
    <div className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-heading text-4xl md:text-5xl mb-4">{villa.title}</h1>
        <div className="flex flex-wrap items-center gap-4 text-[var(--color-text-muted)]">
          <div className="flex items-center gap-1 text-gray-900 font-medium">
            <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
            {villa.rating} <span className="text-gray-500 font-normal">({villa.reviews} ulasan)</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-1">
            <MapPin className="w-5 h-5" />
            {villa.location}
          </div>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12 h-[50vh] min-h-[400px]">
        <div className="md:col-span-2 md:row-span-2 h-full">
          <img src={villa.images[0]} alt="Main" className="w-full h-full object-cover rounded-l-2xl" />
        </div>
        <div className="hidden md:block h-full">
          <img src={villa.images[1]} alt="Gallery 1" className="w-full h-full object-cover" />
        </div>
        <div className="hidden md:block h-full">
          <img src={villa.images[2]} alt="Gallery 2" className="w-full h-full object-cover rounded-tr-2xl" />
        </div>
        <div className="hidden md:block h-full">
          <img src={villa.images[0]} alt="Gallery 3" className="w-full h-full object-cover" />
        </div>
        <div className="hidden md:block h-full">
          <img src={villa.images[1]} alt="Gallery 4" className="w-full h-full object-cover rounded-br-2xl" />
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-12">
        {/* Content */}
        <div className="lg:col-span-2">
          <section className="mb-10">
            <h2 className="font-heading text-2xl mb-4">Tentang paket ini</h2>
            <p className="text-[var(--color-text-muted)] leading-relaxed">{villa.description}</p>
          </section>

          <section className="mb-10">
            <h2 className="font-heading text-2xl mb-6">Fasilitas yang ditawarkan</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 text-[var(--color-text-muted)]"><Wifi className="w-5 h-5" /> WiFi Cepat</div>
              <div className="flex items-center gap-3 text-[var(--color-text-muted)]"><Coffee className="w-5 h-5" /> Termasuk Sarapan</div>
              <div className="flex items-center gap-3 text-[var(--color-text-muted)]"><Car className="w-5 h-5" /> Parkir Gratis</div>
              <div className="flex items-center gap-3 text-[var(--color-text-muted)]"><Wind className="w-5 h-5" /> AC</div>
            </div>
          </section>
        </div>

        {/* Booking Widget */}
        <div>
          <Card className="p-6 sticky top-32">
            <div className="flex justify-between items-end mb-6">
              <div>
                <span className="text-3xl font-bold text-[var(--color-primary)]">Rp {villa.price}</span>
                <span className="text-[var(--color-text-muted)]"> / malam</span>
              </div>
            </div>

            <div className="border border-gray-200 rounded-lg mb-6">
              <div className="flex border-b border-gray-200">
                <div className="flex-1 p-3 border-r border-gray-200">
                  <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Check-in</label>
                  <input type="date" className="w-full outline-none bg-transparent text-sm" />
                </div>
                <div className="flex-1 p-3">
                  <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Check-out</label>
                  <input type="date" className="w-full outline-none bg-transparent text-sm" />
                </div>
              </div>
              <div className="p-3">
                <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Tamu</label>
                <select className="w-full outline-none bg-transparent text-sm">
                  <option>1 Tamu</option>
                  <option>2 Tamu</option>
                  <option>3 Tamu</option>
                  <option>4 Tamu</option>
                </select>
              </div>
            </div>

            <Link to={`/booking/${id}`}>
              <Button size="lg" className="w-full mb-4">Pesan Sekarang</Button>
            </Link>
            <p className="text-center text-sm text-gray-500">Anda belum akan dikenakan biaya</p>

            <div className="mt-6 pt-6 border-t border-gray-100">
              <div className="flex justify-between mb-3 text-[var(--color-text-muted)]">
                <span>Rp {villa.price} x 3 malam</span>
                <span>Rp {(parseInt(villa.price.replace(/\./g, '')) * 3).toLocaleString('id-ID')}</span>
              </div>
              <div className="flex justify-between mb-3 text-[var(--color-text-muted)]">
                <span>Biaya kebersihan</span>
                <span>Rp 150.000</span>
              </div>
              <div className="flex justify-between mb-3 text-[var(--color-text-muted)]">
                <span>Biaya layanan</span>
                <span>Rp 250.000</span>
              </div>
              <div className="flex justify-between font-bold text-lg mt-4 pt-4 border-t border-gray-100">
                <span>Total</span>
                <span>Rp {(parseInt(villa.price.replace(/\./g, '')) * 3 + 150000 + 250000).toLocaleString('id-ID')}</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
