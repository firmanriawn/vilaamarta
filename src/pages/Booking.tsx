import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTheme } from '@/context/ThemeContext';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { CreditCard, QrCode, ChevronLeft } from 'lucide-react';

const PACKAGES = {
  '1': { title: 'Paket Standar', price: '2.500.000', image: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&q=80', desc: 'Seluruh Area Villa' },
  '2': { title: 'Paket Honeymoon', price: '3.200.000', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80', desc: 'Termasuk Sarapan & Dekorasi' },
  '3': { title: 'Paket Keluarga', price: '3.800.000', image: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&q=80', desc: 'Termasuk Sarapan & Ekstra Bed' }
};

export const Booking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { theme } = useTheme();
  const [paymentMethod, setPaymentMethod] = useState<'transfer' | 'qris'>('transfer');

  const pkg = PACKAGES[id as keyof typeof PACKAGES] || PACKAGES['1'];

  return (
    <div className="pt-24 pb-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-[var(--color-text-muted)] hover:text-[var(--color-primary)] mb-8 transition-colors">
        <ChevronLeft className="w-5 h-5" />
        Kembali ke detail
      </button>

      <h1 className="font-heading text-3xl md:text-4xl mb-10">Konfirmasi Pesanan</h1>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Form */}
        <div>
          <section className="mb-10">
            <h2 className="font-heading text-2xl mb-6">Detail Anda</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Nama Depan</label>
                  <input type="text" className="w-full p-3 rounded-lg border border-gray-200 outline-none focus:border-[var(--color-primary)] bg-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Nama Belakang</label>
                  <input type="text" className="w-full p-3 rounded-lg border border-gray-200 outline-none focus:border-[var(--color-primary)] bg-transparent" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Alamat Email</label>
                <input type="email" className="w-full p-3 rounded-lg border border-gray-200 outline-none focus:border-[var(--color-primary)] bg-transparent" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Nomor WhatsApp</label>
                <input type="tel" className="w-full p-3 rounded-lg border border-gray-200 outline-none focus:border-[var(--color-primary)] bg-transparent" />
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-heading text-2xl mb-6">Metode Pembayaran</h2>
            <div className="space-y-4">
              <label className={`flex items-center p-4 border rounded-lg cursor-pointer transition-colors ${paymentMethod === 'transfer' ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/5' : 'border-gray-200'}`}>
                <input 
                  type="radio" 
                  name="payment" 
                  value="transfer" 
                  checked={paymentMethod === 'transfer'} 
                  onChange={() => setPaymentMethod('transfer')}
                  className="mr-4 accent-[var(--color-primary)]"
                />
                <CreditCard className="w-6 h-6 mr-3 text-gray-500" />
                <div>
                  <p className="font-medium">Transfer Bank</p>
                  <p className="text-sm text-gray-500">BCA, Mandiri, BNI, BRI</p>
                </div>
              </label>

              <label className={`flex items-center p-4 border rounded-lg cursor-pointer transition-colors ${paymentMethod === 'qris' ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/5' : 'border-gray-200'}`}>
                <input 
                  type="radio" 
                  name="payment" 
                  value="qris" 
                  checked={paymentMethod === 'qris'} 
                  onChange={() => setPaymentMethod('qris')}
                  className="mr-4 accent-[var(--color-primary)]"
                />
                <QrCode className="w-6 h-6 mr-3 text-gray-500" />
                <div>
                  <p className="font-medium">QRIS</p>
                  <p className="text-sm text-gray-500">Gopay, OVO, Dana, ShopeePay</p>
                </div>
              </label>
            </div>
          </section>
        </div>

        {/* Summary */}
        <div>
          <Card className="p-6 sticky top-32">
            <div className="flex gap-4 mb-6 pb-6 border-b border-gray-100">
              <img 
                src={pkg.image} 
                alt="Villa" 
                className="w-24 h-24 object-cover rounded-lg"
              />
              <div>
                <h3 className="font-heading text-lg font-semibold">{pkg.title}</h3>
                <p className="text-sm text-[var(--color-text-muted)]">{pkg.desc}</p>
                <div className="flex items-center gap-1 mt-2 text-sm">
                  <span className="font-medium">4.9</span>
                  <span className="text-gray-500">(128 ulasan)</span>
                </div>
              </div>
            </div>

            <h3 className="font-heading text-xl mb-4">Ringkasan Harga</h3>
            <div className="space-y-3 text-[var(--color-text-muted)] mb-6 pb-6 border-b border-gray-100">
              <div className="flex justify-between">
                <span>Rp {pkg.price} x 3 malam</span>
                <span>Rp {(parseInt(pkg.price.replace(/\./g, '')) * 3).toLocaleString('id-ID')}</span>
              </div>
              <div className="flex justify-between">
                <span>Biaya kebersihan</span>
                <span>Rp 150.000</span>
              </div>
              <div className="flex justify-between">
                <span>Biaya layanan</span>
                <span>Rp 250.000</span>
              </div>
            </div>

            <div className="flex justify-between font-bold text-xl mb-8">
              <span>Total Pembayaran</span>
              <span>Rp {(parseInt(pkg.price.replace(/\./g, '')) * 3 + 150000 + 250000).toLocaleString('id-ID')}</span>
            </div>

            <Button size="lg" className="w-full" onClick={() => navigate('/payment')}>
              Lanjutkan ke Pembayaran
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
};
