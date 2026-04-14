import React from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Calendar, MapPin } from 'lucide-react';

export const History = () => {
  return (
    <div className="pt-24 pb-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen">
      <h1 className="font-heading text-3xl md:text-4xl mb-10">Riwayat Pesanan</h1>

      <div className="space-y-6">
        {/* Active Booking */}
        <Card className="p-6 flex flex-col md:flex-row gap-6">
          <img 
            src="https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&q=80" 
            alt="Villa" 
            className="w-full md:w-48 h-48 md:h-auto object-cover rounded-lg"
          />
          <div className="flex-1 flex flex-col">
            <div className="flex justify-between items-start mb-2">
              <div>
                <div className="inline-block px-2 py-1 bg-green-100 text-green-800 text-xs font-bold rounded mb-2 uppercase tracking-wider">Dikonfirmasi</div>
                <h3 className="font-heading text-xl font-semibold">Paket Standar</h3>
                <div className="flex items-center gap-1 text-sm text-[var(--color-text-muted)] mt-1">
                  <MapPin className="w-4 h-4" /> Villa Amarta
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-lg">Rp 7.900.000</p>
                <p className="text-xs text-gray-500">Dibayar via Transfer</p>
              </div>
            </div>

            <div className="flex items-center gap-4 py-4 my-4 border-y border-gray-100 text-sm">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[var(--color-primary)]" />
                <div>
                  <p className="text-gray-500 text-xs">Check-in</p>
                  <p className="font-medium">15 Okt 2026</p>
                </div>
              </div>
              <div className="w-px h-8 bg-gray-200" />
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[var(--color-primary)]" />
                <div>
                  <p className="text-gray-500 text-xs">Check-out</p>
                  <p className="font-medium">18 Okt 2026</p>
                </div>
              </div>
            </div>

            <div className="mt-auto flex gap-3 justify-end">
              <Button variant="outline" size="sm">Dapatkan Petunjuk Arah</Button>
              <Button size="sm">Hubungi Host</Button>
            </div>
          </div>
        </Card>

        {/* Past Booking */}
        <Card className="p-6 flex flex-col md:flex-row gap-6 opacity-75">
          <img 
            src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80" 
            alt="Cabin" 
            className="w-full md:w-48 h-48 md:h-auto object-cover rounded-lg grayscale"
          />
          <div className="flex-1 flex flex-col">
            <div className="flex justify-between items-start mb-2">
              <div>
                <div className="inline-block px-2 py-1 bg-gray-100 text-gray-600 text-xs font-bold rounded mb-2 uppercase tracking-wider">Selesai</div>
                <h3 className="font-heading text-xl font-semibold">Paket Honeymoon</h3>
                <div className="flex items-center gap-1 text-sm text-[var(--color-text-muted)] mt-1">
                  <MapPin className="w-4 h-4" /> Villa Amarta
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-lg">Rp 9.600.000</p>
              </div>
            </div>

            <div className="flex items-center gap-4 py-4 my-4 border-y border-gray-100 text-sm">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-gray-400" />
                <div>
                  <p className="text-gray-500 text-xs">Check-in</p>
                  <p className="font-medium">10 Jan 2026</p>
                </div>
              </div>
              <div className="w-px h-8 bg-gray-200" />
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-gray-400" />
                <div>
                  <p className="text-gray-500 text-xs">Check-out</p>
                  <p className="font-medium">13 Jan 2026</p>
                </div>
              </div>
            </div>

            <div className="mt-auto flex gap-3 justify-end">
              <Button variant="outline" size="sm">Tulis Ulasan</Button>
              <Button size="sm">Pesan Lagi</Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
