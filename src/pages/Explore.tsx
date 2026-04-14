import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Star, Users, BedDouble, Bath } from 'lucide-react';
import { Link } from 'react-router-dom';

const PACKAGES = [
  {
    id: '1',
    title: 'Paket Standar',
    location: 'Seluruh Area Villa',
    price: '2.500.000',
    rating: 4.9,
    guests: 4,
    bedrooms: 2,
    baths: 2,
    image: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&q=80'
  },
  {
    id: '2',
    title: 'Paket Honeymoon',
    location: 'Termasuk Sarapan & Dekorasi',
    price: '3.200.000',
    rating: 5.0,
    guests: 2,
    bedrooms: 1,
    baths: 2,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80'
  },
  {
    id: '3',
    title: 'Paket Keluarga',
    location: 'Termasuk Sarapan & Ekstra Bed',
    price: '3.800.000',
    rating: 4.8,
    guests: 6,
    bedrooms: 3,
    baths: 3,
    image: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&q=80'
  }
];

export const Explore = () => {
  const { theme } = useTheme();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex justify-between items-end mb-10">
        <div>
          <h2 className="font-heading text-3xl md:text-4xl mb-2">Pilihan Paket Menginap</h2>
          <p className="text-[var(--color-text-muted)]">Pilih paket yang sesuai dengan kebutuhan liburan Anda.</p>
        </div>
        <Button variant="outline" className="hidden sm:flex">Lihat Semua</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PACKAGES.map((pkg) => (
          <Link key={pkg.id} to={`/detail/${pkg.id}`}>
            <Card hoverable className="h-full flex flex-col group">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={pkg.image} 
                  alt={pkg.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md flex items-center gap-1 text-sm font-medium text-gray-900">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  {pkg.rating}
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-heading text-xl font-semibold mb-1">{pkg.title}</h3>
                    <p className="text-[var(--color-text-muted)] text-sm">{pkg.location}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-[var(--color-primary)]">Rp {pkg.price}</p>
                    <p className="text-xs text-[var(--color-text-muted)]">per malam</p>
                  </div>
                </div>

                <div className="mt-auto pt-4 border-t border-gray-100 flex items-center gap-4 text-sm text-[var(--color-text-muted)]">
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" /> {pkg.guests} Tamu
                  </div>
                  <div className="flex items-center gap-1">
                    <BedDouble className="w-4 h-4" /> {pkg.bedrooms} Kamar
                  </div>
                  <div className="flex items-center gap-1">
                    <Bath className="w-4 h-4" /> {pkg.baths} K. Mandi
                  </div>
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
};
